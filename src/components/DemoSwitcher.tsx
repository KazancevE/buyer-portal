import type { Scenario, ScenarioId } from '../types'

interface DemoSwitcherProps {
  scenarios: Scenario[]
  value: ScenarioId
  onChange: (id: ScenarioId) => void
}

export function DemoSwitcher({ scenarios, value, onChange }: DemoSwitcherProps) {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Демо-сценарии для проверки
        </p>
        <label className="flex min-w-0 flex-1 items-center gap-2 sm:max-w-md sm:flex-none">
          <span className="sr-only">Сценарий заявки</span>
          <select
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none ring-indigo-500 focus:ring-2"
            value={value}
            onChange={(event) => onChange(event.target.value as ScenarioId)}
          >
            {scenarios.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>
                {scenario.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  )
}
