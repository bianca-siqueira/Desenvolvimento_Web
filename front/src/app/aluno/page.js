"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import RedacaoList from "@/components/RedacaoList";
import LeitorRedacao from "@/components/LeitorRedacao";
import VisualizadorFeedback from "@/components/VisualizadorFeedback";
import FormularioEnvioRedacao from "@/components/FormularioEnvioRedacao";
import { apiFetch, removerToken } from "@/services/api";

export default function AlunoPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState(null);
  const [minhasRedacoes, setMinhasRedacoes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        const pessoa = await apiFetch("/api/auth/me");
        if (pessoa.perfil !== "aluno") {
          router.replace("/professor");
          return;
        }

        const redacoes = await apiFetch("/api/redacoes/minhas");
        if (!ativo) return;

        setUsuario(pessoa);
        setMinhasRedacoes(redacoes);
        setSelectedId(redacoes[0]?.id ?? null);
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

  async function handleEnviarRedacao(dados) {
    setEnviando(true);
    setErro("");
    setMensagem("");

    try {
      const novaRedacao = await apiFetch("/api/redacoes", {
        method: "POST",
        body: JSON.stringify(dados),
      });
      setMinhasRedacoes((anteriores) => [novaRedacao, ...anteriores]);
      setSelectedId(novaRedacao.id);
      setMensagem("Redação enviada com sucesso! Ela já está disponível para o professor.");
    } catch (error) {
      throw error;
    } finally {
      setEnviando(false);
    }
  }

  if (carregando) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Carregando suas redações...</div>;
  }

  if (!usuario) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center">
        <p className="text-sm text-red-600">{erro || "Não foi possível carregar sua conta."}</p>
      </div>
    );
  }

  const selectedRedacao = minhasRedacoes.find((redacao) => redacao.id === selectedId);
  const emAnaliseCount = minhasRedacoes.filter((redacao) => redacao.status !== "Revisado").length;

  return (
    <div className="flex h-screen flex-col bg-slate-50 font-sans">
      <Header totalRedacoes={minhasRedacoes.length} pendentesCount={emAnaliseCount} usuario={usuario} />

      <div className="flex flex-1 flex-col overflow-hidden md:flex-row">
        <RedacaoList
          redacoes={minhasRedacoes}
          selectedId={selectedId}
          onSelectRedacao={setSelectedId}
          titulo="Minhas redações"
          descricao="Selecione uma redação para consultar o andamento"
        />

        <main className="flex flex-1 flex-col gap-5 overflow-y-auto p-4 md:p-6">
          <FormularioEnvioRedacao onEnviar={handleEnviarRedacao} enviando={enviando} />

          {mensagem && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{mensagem}</p>}
          {erro && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{erro}</p>}

          {selectedRedacao ? (
            <>
              <LeitorRedacao redacao={selectedRedacao} />
              <VisualizadorFeedback redacao={selectedRedacao} />
            </>
          ) : (
            <div className="flex min-h-48 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 text-center text-sm text-slate-400">
              Você ainda não enviou redações. Use o formulário acima para enviar sua primeira produção.
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
