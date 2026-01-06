import { FaExclamationTriangle } from "react-icons/fa";
import type { DayData, SupervisorState } from "../types";

const getStateStyles = (state: SupervisorState) => {
  switch (state) {
    case "P":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    case "S":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "I":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    case "B":
      return "bg-rose-500/20 text-rose-400 border-rose-500/30";
    case "D":
      return "bg-neutral-800 text-neutral-500 border-neutral-700";
    default:
      return "text-neutral-700 border-transparent";
  }
};

interface ScheduleTableProps {
  schedule: DayData[];
}

export const ScheduleTable = ({ schedule }: ScheduleTableProps) => {
  return (
    <div className="w-full max-w-6xl mx-auto mt-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-4">
        <h3 className="text-xl font-bold text-white">Cronograma Generado</h3>

        <div className="flex gap-3 text-xs font-medium text-neutral-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span> Subida
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            Inducción
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Perforando
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span> Bajada
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-neutral-600"></span>
            Descanso
          </span>
        </div>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-[4rem_1fr_1fr_1fr_4rem_2.5fr] gap-1 bg-neutral-950/50 p-4 border-b border-neutral-800 sticky top-0 backdrop-blur-sm z-10 text-xs uppercase tracking-wider font-semibold text-neutral-400">
              <div className="text-center">Dias</div>
              <div className="text-center text-blue-400">S1</div>
              <div className="text-center text-purple-400">S2</div>
              <div className="text-center text-orange-400">S3</div>
              <div className="text-center">Total</div>
              <div className="pl-4">Alertas</div>
            </div>

            <div className="max-h-[600px] overflow-y-auto custom-scrollbar">
              {schedule.map((day) => {
                const isStartup = day.day < 6;
                const isTotalError = !isStartup && day.countP !== 2;

                return (
                  <div
                    key={day.day}
                    className={`grid grid-cols-[4rem_1fr_1fr_1fr_4rem_2.5fr] gap-x-2 gap-y-1 p-2 border-b border-neutral-800/50 hover:bg-neutral-800/30 transition-colors items-center text-sm ${isTotalError ? "bg-rose-900/10" : ""}`}
                  >
                    <div className="text-center font-mono text-neutral-500">
                      {day.day + 1}
                    </div>

                    <div
                      className={`flex justify-center items-center h-8 rounded border font-bold ${getStateStyles(day.s1)}`}
                    >
                      {day.s1}
                    </div>

                    <div
                      className={`flex justify-center items-center h-8 rounded border font-bold ${getStateStyles(day.s2)}`}
                    >
                      {day.s2}
                    </div>

                    <div
                      className={`flex justify-center items-center h-8 rounded border font-bold ${getStateStyles(day.s3)}`}
                    >
                      {day.s3}
                    </div>
                    <div
                      className={`text-center font-bold ${isTotalError ? "text-rose-500" : "text-emerald-500"}`}
                    >
                      {day.countP}
                    </div>

                    <div className="pl-4 text-xs font-medium">
                      {day.alert && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          <FaExclamationTriangle />
                          {day.alert}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
