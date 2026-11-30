"use client";

import { useRouter } from "next/navigation";
import { removerToken } from "@/services/api";

export default function Header({ totalRedacoes, pendentesCount, usuario }) {
  const router = useRouter();
  const isProfessor = usuario?.perfil === "professor";

  function handleLogout() {
    removerToken();
    router.replace("/");
  }

  return (
    <header className="w-full bg-white border-b border-slate-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 text-white font-bold p-2 rounded-lg text-lg">CN</div>
        <div>
          <h1 className="text-xl font-bold text-slate-800">CorretorNota1000</h1>
          <p className="text-xs text-slate-500">Sistema de Apoio à Correção Transparente</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden text-right text-xs text-slate-600 md:block">
          <p><span className="font-semibold text-slate-800">{totalRedacoes}</span>{isProfessor ? " redações recebidas" : " minhas redações"}</p>
          <p><span className="font-semibold text-amber-600">{pendentesCount}</span>{isProfessor ? " pendentes" : " em análise"}</p>
        </div>

        <div className="hidden h-6 w-px bg-slate-200 sm:block" />

        {usuario && (
          <div className="hidden flex-col text-right md:flex">
            <span className="text-sm font-semibold leading-tight text-slate-800">{usuario.nome}</span>
            <span className="text-xs capitalize text-slate-500">{usuario.perfil}</span>
          </div>
        )}

        <div className="hidden h-8 w-px bg-slate-200 sm:block" />

        <button
          onClick={handleLogout}
          className="rounded-lg border border-red-200 px-3.5 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
