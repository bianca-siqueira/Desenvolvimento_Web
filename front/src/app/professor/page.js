"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import RedacaoList from "@/components/RedacaoList";
import LeitorRedacao from "@/components/LeitorRedacao";
import FormularioCorrecao from "@/components/FormularioCorrecao";
import { CRITERIOS } from "@/constants/criterios";
import { apiFetch, removerToken } from "@/services/api";

export default function ProfessorPage() {
  const [usuario, setUsuario] = useState(null);
  const [redacoes, setRedacoes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const router = useRouter();

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        const pessoa = await apiFetch("/api/auth/me");
        if (pessoa.perfil !== "professor") {
          router.replace("/aluno");
          return;
        }

        const lista = await apiFetch("/api/redacoes");
        if (!ativo) return;

        setUsuario(pessoa);
        setRedacoes(lista);
        setSelectedId(lista[0]?.id ?? null);
      } catch (error) {
        if (error.status === 401) {
          removerToken();
          router.replace("/");
          return;
        }
        if (ativo) setErro(error.message);
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarDados();
    return () => { ativo = false; };
  }, [router]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = setTimeout(() => setFeedback(null), 5000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function handleSalvarCorrecao(id, correcao, novoStatus) {
    try {
      const atualizada = await apiFetch(`/api/redacoes/${id}/correcao`, {
        method: "PATCH",
        body: JSON.stringify({ ...correcao, status: novoStatus }),
      });
      setRedacoes((anteriores) => anteriores.map((redacao) => redacao.id === id ? atualizada : redacao));
      setFeedback({
        tipo: "sucesso",
        mensagem: novoStatus === "Revisado"
          ? "Correção finalizada! O feedback foi liberado para o aluno."
          : "Rascunho salvo no banco de dados.",
      });
    } catch (error) {
      setFeedback({ tipo: "erro", mensagem: error.message });
      throw error;
    }
  }

  function handleAtualizarIA(id, avaliacaoIA) {
    setRedacoes((anteriores) => anteriores.map((redacao) => redacao.id === id
      ? { ...redacao, avaliacaoIA, destaques: avaliacaoIA.destaques, status: "Em Análise" }
      : redacao));
  }

  function handleSelecionarRedacao(id) {
    setSelectedId(id);
    setFeedback(null);
  }

  if (carregando) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Carregando redações...</div>;
  }

  if (!usuario) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center">
        <p className="text-sm text-red-600">{erro || "Não foi possível carregar sua conta."}</p>
      </div>
    );
  }

  const selectedRedacao = redacoes.find((redacao) => redacao.id === selectedId);
  const pendentesCount = redacoes.filter((redacao) => redacao.status !== "Revisado").length;

  return (
    <div className="flex h-screen flex-col bg-slate-50 font-sans">
      <Header totalRedacoes={redacoes.length} pendentesCount={pendentesCount} usuario={usuario} />

      <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
        <RedacaoList
          redacoes={redacoes}
          selectedId={selectedId}
          onSelectRedacao={handleSelecionarRedacao}
          titulo="Redações recebidas"
          descricao="Selecione um aluno para visualizar a redação"
        />

        <main className="flex flex-1 flex-col gap-6 overflow-y-auto p-4 md:p-6">
          {erro && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{erro}</p>}
          {selectedRedacao ? (
            <>
              <LeitorRedacao redacao={selectedRedacao} />
              <FormularioCorrecao
                key={selectedRedacao.id}
                redacao={selectedRedacao}
                criterios={CRITERIOS}
                feedback={feedback}
                onSalvar={handleSalvarCorrecao}
                onFeedback={setFeedback}
                onAtualizarIA={handleAtualizarIA}
              />
            </>
          ) : (
            <div className="flex min-h-64 items-center justify-center text-center text-sm text-slate-400">
              Ainda não há redações enviadas pelos alunos.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
