"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, salvarToken } from "@/services/api";

export default function LoginPage() {
  const router = useRouter();
  const [modo, setModo] = useState("login");
  const [perfil, setPerfil] = useState("aluno");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [turma, setTurma] = useState("");
  const [codigoConvite, setCodigoConvite] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  const isProfessor = perfil === "professor";
  const estaCadastrando = modo === "cadastro";

  function trocarModo(novoModo) {
    setModo(novoModo);
    setErro("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const endpoint = estaCadastrando ? "/api/auth/register" : "/api/auth/login";
      const corpo = estaCadastrando
        ? { nome, email, senha, perfil, turma: turma || null, codigo_convite: codigoConvite || null }
        : { email, senha, perfil };

      const resposta = await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify(corpo),
      });

      salvarToken(resposta.access_token);
      router.push(resposta.usuario.perfil === "professor" ? "/professor" : "/aluno");
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-xl mb-3">
            CN
          </div>
          <h1 className="text-2xl font-bold text-slate-800">CorretorNota1000</h1>
          <p className="text-sm text-slate-500 mt-1">
            {estaCadastrando ? "Crie sua conta para acessar a plataforma" : "Acesse sua conta para continuar"}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-slate-100 rounded-xl mb-5 border border-slate-200/60">
          <button
            type="button"
            onClick={() => setPerfil("aluno")}
            className={`py-2 px-4 text-sm font-semibold rounded-lg transition-all ${perfil === "aluno" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-200/50"}`}
          >
            Aluno
          </button>
          <button
            type="button"
            onClick={() => setPerfil("professor")}
            className={`py-2 px-4 text-sm font-semibold rounded-lg transition-all ${isProfessor ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-200/50"}`}
          >
            Professor
          </button>
        </div>

        {erro && (
          <div role="alert" className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
            {erro}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {estaCadastrando && (
            <>
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-slate-700 mb-1">Nome completo</label>
                <input
                  id="nome"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  autoComplete="name"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {perfil === "aluno" ? (
                <div>
                  <label htmlFor="turma" className="block text-sm font-medium text-slate-700 mb-1">Turma (opcional)</label>
                  <input
                    id="turma"
                    type="text"
                    maxLength={100}
                    value={turma}
                    onChange={(event) => setTurma(event.target.value)}
                    placeholder="Ex.: 3º Ano A"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="codigoConvite" className="block text-sm font-medium text-slate-700 mb-1">Código de convite do professor</label>
                  <input
                    id="codigoConvite"
                    type="password"
                    required
                    value={codigoConvite}
                    onChange={(event) => setCodigoConvite(event.target.value)}
                    autoComplete="off"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-slate-500 mt-1">Solicite o código ao responsável pela plataforma.</p>
                </div>
              )}
            </>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="senha" className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
            <div className="relative">
              <input
                id="senha"
                type={mostrarSenha ? "text" : "password"}
                required
                minLength={estaCadastrando ? 8 : undefined}
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                autoComplete={estaCadastrando ? "new-password" : "current-password"}
                className="w-full px-4 py-2.5 pr-20 rounded-lg border border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setMostrarSenha((atual) => !atual)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-700"
              >
                {mostrarSenha ? "Ocultar" : "Mostrar"}
              </button>
            </div>
            {estaCadastrando && <p className="text-xs text-slate-500 mt-1">A senha deve ter pelo menos 8 caracteres.</p>}
          </div>

          <button
            type="submit"
            disabled={carregando}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg shadow-sm transition"
          >
            {carregando ? "Aguarde..." : estaCadastrando ? "Criar conta" : "Entrar na plataforma"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          {estaCadastrando ? "Já possui uma conta?" : "Ainda não possui uma conta?"}{" "}
          <button
            type="button"
            onClick={() => trocarModo(estaCadastrando ? "login" : "cadastro")}
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            {estaCadastrando ? "Fazer login" : "Adicionar conta / Cadastrar"}
          </button>
        </div>
      </div>
    </div>
  );
}
