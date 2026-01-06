import { useState } from "react";
import "./App.css";
import { ConfigurationForm } from "./components/configuration-form";
import { ScheduleTable } from "./components/schedule-table";
import type { DayData, SimulationConfig } from "./types";
import { calculateSchedule } from "./utils/scheduler";

function App() {
  const [schedule, setSchedule] = useState<DayData[] | null>(null);
  const [currentConfig, setCurrentConfig] = useState<SimulationConfig | null>(
    null,
  );

  const handleCalculate = (config: SimulationConfig) => {
    const result = calculateSchedule(config);
    setSchedule(result);
    setCurrentConfig(config);
  };

  return (
    <div className="min-h-screen bg-neutral-950 py-12 px-4 font-sans text-neutral-100 selection:bg-blue-500 selection:text-white">
      <header className="max-w-7xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
          Planificador de <span className="text-blue-500">Turnos Mineros</span>
        </h1>
        <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
          Algoritmo avanzado de gestión y validación para supervisores de
          perforación.
        </p>
      </header>

      <ConfigurationForm onCalculate={handleCalculate} />

      {schedule && currentConfig && (
        <div className="mt-8">
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-sm text-neutral-400 shadow-lg">
              <span>
                Régimen:{" "}
                <strong className="text-white">
                  {currentConfig.workDays}x{currentConfig.restDays}
                </strong>
              </span>
              <span className="w-1 h-1 rounded-full bg-neutral-700"></span>
              <span>
                Inducción:{" "}
                <strong className="text-white">
                  {currentConfig.inductionDays} días
                </strong>
              </span>
            </div>
          </div>
          <ScheduleTable schedule={schedule} />
        </div>
      )}
    </div>
  );
}

export default App;
