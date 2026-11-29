"use client";

import { useState } from "react";
import CriterioInput from "./CriterioInput";
import { NOTA_MAXIMA_CRITERIO, NOTA_MAXIMA_TOTAL, somarNotas } from "@/utils/notas";
import { apiFetch } from "@/services/api";

const ESTILOS_FEEDBACK = {
  sucesso: "bg-emerald-50 border-emerald-300 text-emerald-800",
  erro: "bg-red-50 border-red-300 text-red-800",
  info: "bg-blue-50 border-blue-300 text-blue-800",
};

const NOTAS_PERMITIDAS = [0, 40, 80, 120, 160, 200];

function notaValida(valor) {
  if (valor === "" || valor === null || valor === undefined) return false;
  return NOTAS_PERMITIDAS.includes(Number(valor));
}

export default function FormularioCorrecao({
  redacao,
  criterios,
  feedback,
  onSalvar,
  onFeedback,
  onAtualizarIA,
}) {
  const avaliacaoInicial = redacao.avaliacaoIA || null;
  const notasIniciais = redacao.correcao?.notas || avaliacaoInicial?.notas || {};
  const [avaliacaoIA, setAvaliacaoIA] = useState(avaliacaoInicial);
  const [notas, setNotas] = useState(() => Object.fromEntries(
    criterios.map((criterio) => [criterio.id, notasIniciais[criterio.id] ?? ""]),
  ));
  const [justificativa, setJustificativa] = useState(
    redacao.correcao?.justificativa || avaliacaoInicial?.justificativa || "",
  );
  const [comentario, setComentario] = useState(redacao.correcao?.comentario || "");
  const [carregandoIA, setCarregandoIA] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [erroIA, setErroIA] = useState(null);

  const totalProfessor = somarNotas(notas);
  const totalIA = avaliacaoIA ? somarNotas(avaliacaoIA.notas) : null;
  const todasNotasValidas = criterios.every((criterio) => notaValida(notas[criterio.id]));

  async function handleCorrigirComIA() {
    setCarregandoIA(true);
    setErroIA(null);
    onFeedback(null);

    try {
      const resultado = await apiFetch(`/api/redacoes/${redacao.id}/analisar`, {
        method: "POST",
      });
      const novaAvaliacao = resultado.avaliacaoIA;

      if (!novaAvaliacao?.notas || typeof novaAvaliacao.justificativa !== "string") {
        throw new Error("A API não retornou uma avaliação válida.");
      }

      const notasValidas = criterios.every((criterio) =>
        NOTAS_PERMITIDAS.includes(Number(novaAvaliacao.notas[criterio.id]))
      );
      if (!notasValidas) throw new Error("A resposta da IA possui notas inválidas.");

      setAvaliacaoIA(novaAvaliacao);
      setNotas(Object.fromEntries(criterios.map((criterio) => [
        criterio.id,
        Number(novaAvaliacao.notas[criterio.id]),
      ])));
      setJustificativa(novaAvaliacao.justificativa);
      onAtualizarIA(redacao.id, novaAvaliacao);
      onFeedback({
        tipo: "sucesso",
        mensagem: "Análise gerada e salva. Revise as sugestões antes de liberar o feedback.",
      });
    } catch (error) {
      setErroIA(error.message);
    } finally {
      setCarregandoIA(false);
    }
  }

  function handleNotaChange(criterioId, valor) {
    setNotas((anteriores) => ({ ...anteriores, [criterioId]: valor }));
  }

  function restaurarSugestaoIA() {
    if (!avaliacaoIA) return;
    setNotas(Object.fromEntries(criterios.map((criterio) => [
      criterio.id,
      avaliacaoIA.notas[criterio.id],
    ])));
    setJustificativa(avaliacaoIA.justificativa);
    onFeedback({ tipo: "info", mensagem: "Notas e justificativa restauradas para a sugestão da IA." });
  }

  async function enviar(novoStatus) {
    if (!todasNotasValidas) {
      onFeedback({
        tipo: "erro",
        mensagem: "Cada competência deve receber uma nota de 0, 40, 80, 120, 160 ou 200 pontos.",
      });
      return;
    }

    if (!justificativa.trim()) {
      onFeedback({
        tipo: "erro",
        mensagem: "Preencha a justificativa da avaliação antes de salvar.",
      });
      return;
    }

    const notasNumericas = Object.fromEntries(
      criterios.map((criterio) => [criterio.id, Number(notas[criterio.id])]),
    );

    setSalvando(true);
    try {
      await onSalvar(
        redacao.id,
        {
          notas: notasNumericas,
          justificativa: justificativa.trim(),
          comentario: comentario.trim(),
        },
        novoStatus,
      );
    } catch (error) {
      onFeedback({ tipo: "erro", mensagem: error.message });
    } finally {
      setSalvando(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    enviar("Revisado");
  }

  return (
    <section className="mx-auto w-full max-w-6xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Correção do Professor</span>
          <h3 className="text-lg font-bold text-slate-800">Revise a avaliação sugerida pela IA</h3>
          {!avaliacaoIA && <p className="mt-1 text-xs text-slate-500">Esta redação ainda não foi analisada pela IA.</p>}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleCorrigirComIA}
            disabled={carregandoIA || salvando}
            className="rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-50"
          >
            {carregandoIA ? "Analisando com IA..." : avaliacaoIA ? "Gerar nova análise com IA" : "Analisar com IA"}
          </button>

          <div className="sm:text-right">
            <p className="text-xs text-slate-500">Nota total</p>
            <p className="text-2xl font-bold text-slate-800">
              {totalProfessor}<span className="text-sm font-medium text-slate-400"> / {NOTA_MAXIMA_TOTAL}</span>
            </p>
            <p className="text-xs text-indigo-700">IA sugeriu: {totalIA ?? "—"}</p>
          </div>
        </div>
      </div>

      {erroIA && <div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">Falha na comunicação com a API: {erroIA}</div>}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {criterios.map((criterio) => (
            <CriterioInput
              key={criterio.id}
              criterio={criterio}
              notaSugerida={avaliacaoIA?.notas?.[criterio.id]}
              valor={notas[criterio.id]}
              onChange={handleNotaChange}
              max={NOTA_MAXIMA_CRITERIO}
              invalido={notas[criterio.id] !== "" && !notaValida(notas[criterio.id])}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="justificativa" className="text-sm font-semibold text-slate-800">Justificativa da avaliação</label>
            <textarea
              id="justificativa"
              rows={5}
              value={justificativa}
              onChange={(event) => setJustificativa(event.target.value)}
              className="w-full rounded-md border border-slate-300 bg-white p-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="comentario" className="text-sm font-semibold text-slate-800">Comentário para o aluno</label>
            <textarea
              id="comentario"
              rows={5}
              value={comentario}
              onChange={(event) => setComentario(event.target.value)}
              placeholder="Escreva um comentário pessoal para o estudante (opcional)."
              className="w-full rounded-md border border-slate-300 bg-white p-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
        </div>

        {feedback && (
          <div role={feedback.tipo === "erro" ? "alert" : "status"} className={`rounded-lg border px-4 py-3 text-sm font-medium ${ESTILOS_FEEDBACK[feedback.tipo]}`}>
            {feedback.mensagem}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button type="button" onClick={restaurarSugestaoIA} disabled={!avaliacaoIA || salvando} className="px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-40">
            Restaurar sugestão da IA
          </button>
          <button type="button" onClick={() => enviar("Em Análise")} disabled={salvando} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50">
            {salvando ? "Salvando..." : "Salvar rascunho"}
          </button>
          <button type="submit" disabled={salvando} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50">
            {salvando ? "Salvando..." : "Liberar feedback ao aluno"}
          </button>
        </div>
      </form>
    </section>
  );
}
