"use client";

import { useState } from "react";

export default function FormularioEnvioRedacao({ onEnviar, enviando }) {
  const [aberto, setAberto] = useState(false);
  const [tema, setTema] = useState("");
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");

    if (texto.trim().length < 50) {
      setErro("A redação precisa ter pelo menos 50 caracteres.");
      return;
    }

    try {
      await onEnviar({ tema: tema.trim(), texto: texto.trim() });
      setTema("");
      setTexto("");
      setAberto(false);
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <section className="w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-slate-800">Minhas redações</h2>
          <p className="text-xs text-slate-500">Você pode enviar quantas redações quiser.</p>
        </div>
        <button
          type="button"
          onClick={() => { setAberto((atual) => !atual); setErro(""); }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {aberto ? "Fechar formulário" : "+ Enviar nova redação"}
        </button>
      </div>

      {aberto && (
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5">
          <div>
            <label htmlFor="tema-redacao" className="mb-1 block text-sm font-medium text-slate-700">Tema da redação</label>
            <input
              id="tema-redacao"
              type="text"
              required
              minLength={3}
              maxLength={255}
              value={tema}
              onChange={(event) => setTema(event.target.value)}
              placeholder="Informe o tema proposto"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <div>
            <label htmlFor="texto-redacao" className="mb-1 block text-sm font-medium text-slate-700">Texto da redação</label>
            <textarea
              id="texto-redacao"
              required
              minLength={50}
              maxLength={15000}
              rows={9}
              value={texto}
              onChange={(event) => setTexto(event.target.value)}
              placeholder="Digite ou cole sua redação aqui (mínimo de 50 caracteres)."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <p className="mt-1 text-right text-xs text-slate-400">{texto.length}/15000 caracteres</p>
          </div>

          {erro && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{erro}</p>}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={enviando}
              className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando ? "Enviando..." : "Enviar redação"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
