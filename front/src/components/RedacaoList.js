import StatusBadge from "./StatusBadge";
import { NOTA_MAXIMA_TOTAL, somarNotas } from "@/utils/notas";

export default function RedacaoList({
  redacoes,
  selectedId,
  onSelectRedacao,
  titulo = "Redações Recebidas",
  descricao = "Selecione uma redação para visualizar o texto",
}) {
  return (
    <aside className="flex max-h-56 w-full shrink-0 flex-col border-b border-slate-200 bg-white md:h-full md:max-h-none md:w-80 md:border-b-0 md:border-r lg:w-96">
      <div className="border-b border-slate-100 p-4">
        <h2 className="font-semibold text-slate-800">{titulo}</h2>
        <p className="text-xs text-slate-500">{descricao}</p>
      </div>

      <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
        {redacoes.length === 0 ? (
          <p className="p-4 text-sm text-slate-400">Nenhuma redação encontrada.</p>
        ) : redacoes.map((item) => {
          const isSelected = item.id === selectedId;
          const notas = item.correcao?.notas;

          return (
            <button
              key={item.id}
              onClick={() => onSelectRedacao(item.id)}
              className={`flex w-full flex-col gap-2 p-4 text-left transition-colors hover:bg-slate-50 ${isSelected ? "border-l-4 border-indigo-600 bg-indigo-50/70" : ""}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className={`text-sm font-semibold ${isSelected ? "text-indigo-900" : "text-slate-800"}`}>{item.aluno}</h3>
                  <p className="text-xs text-slate-500">{item.turma}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <p className="line-clamp-2 text-xs font-normal text-slate-600">{item.tema}</p>

              {notas && (
                <p className="text-xs text-slate-500">
                  Nota final: <strong className="text-slate-700">{somarNotas(notas)} / {NOTA_MAXIMA_TOTAL}</strong>
                </p>
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
