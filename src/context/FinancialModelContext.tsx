import { createContext, useContext, useState, useMemo, type ReactNode } from 'react'

export type Scenario = 'base' | 'upside' | 'downside'

interface FinancialDrivers {
  mau: number
  payerPct: number
  arppu: number
  creators: number
  gmvPerCreator: number
  takeRate: number
  creatorShare: number
  mauGrowth: number
  creatorGrowth: number
  retention: number
  rdPct: number
  tsPct: number
  modCostPerTx: number
}

interface FinancialOutputs {
  gmv: number
  netRevenue: number
  creatorPayouts: number
  grossProfit: number
  yearlyProjections: YearProjection[]
}

interface YearProjection {
  year: number
  mau: number
  creators: number
  gmv: number
  netRevenue: number
  costs: number
  profit: number
}

interface FinancialModelContextValue {
  scenario: Scenario
  setScenario: (s: Scenario) => void
  drivers: FinancialDrivers
  setDriver: <K extends keyof FinancialDrivers>(key: K, value: FinancialDrivers[K]) => void
  setDrivers: (partial: Partial<FinancialDrivers>) => void
  outputs: FinancialOutputs
  resetToScenario: (s: Scenario) => void
}

const FinancialModelContext = createContext<FinancialModelContextValue | null>(null)

const SCENARIO_DEFAULTS: Record<Scenario, FinancialDrivers> = {
  base: {
    mau: 50000,
    payerPct: 5,
    arppu: 15,
    creators: 2000,
    gmvPerCreator: 500,
    takeRate: 10,
    creatorShare: 70,
    mauGrowth: 20,
    creatorGrowth: 30,
    retention: 40,
    rdPct: 50,
    tsPct: 15,
    modCostPerTx: 0.05,
  },
  upside: {
    mau: 75000,
    payerPct: 8,
    arppu: 20,
    creators: 3500,
    gmvPerCreator: 750,
    takeRate: 12,
    creatorShare: 65,
    mauGrowth: 35,
    creatorGrowth: 50,
    retention: 55,
    rdPct: 45,
    tsPct: 12,
    modCostPerTx: 0.03,
  },
  downside: {
    mau: 25000,
    payerPct: 3,
    arppu: 10,
    creators: 800,
    gmvPerCreator: 300,
    takeRate: 8,
    creatorShare: 75,
    mauGrowth: 10,
    creatorGrowth: 15,
    retention: 25,
    rdPct: 60,
    tsPct: 20,
    modCostPerTx: 0.08,
  },
}

function computeOutputs(d: FinancialDrivers): FinancialOutputs {
  const gmv = d.creators * d.gmvPerCreator
  const netRevenue = gmv * (d.takeRate / 100)
  const creatorPayouts = gmv * (d.creatorShare / 100)
  const costs = netRevenue * ((d.rdPct + d.tsPct) / 100) + gmv * d.modCostPerTx
  const grossProfit = netRevenue - costs

  const yearlyProjections: YearProjection[] = []
  let mau = d.mau
  let creators = d.creators

  for (let year = 1; year <= 5; year++) {
    const yGmv = creators * d.gmvPerCreator
    const yRevenue = yGmv * (d.takeRate / 100)
    const yCosts = yRevenue * ((d.rdPct + d.tsPct) / 100) + yGmv * d.modCostPerTx
    yearlyProjections.push({
      year,
      mau: Math.round(mau),
      creators: Math.round(creators),
      gmv: Math.round(yGmv),
      netRevenue: Math.round(yRevenue),
      costs: Math.round(yCosts),
      profit: Math.round(yRevenue - yCosts),
    })
    mau *= 1 + d.mauGrowth / 100
    creators *= 1 + d.creatorGrowth / 100
  }

  return { gmv, netRevenue, creatorPayouts, grossProfit, yearlyProjections }
}

export function FinancialModelProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenarioState] = useState<Scenario>('base')
  const [drivers, setDriversState] = useState<FinancialDrivers>(SCENARIO_DEFAULTS.base)

  const setScenario = (s: Scenario) => {
    setScenarioState(s)
    setDriversState(SCENARIO_DEFAULTS[s])
  }

  const setDriver = <K extends keyof FinancialDrivers>(key: K, value: FinancialDrivers[K]) => {
    setDriversState((prev) => ({ ...prev, [key]: value }))
  }

  const setDriversBatch = (partial: Partial<FinancialDrivers>) => {
    setDriversState((prev) => ({ ...prev, ...partial }))
  }

  const resetToScenario = (s: Scenario) => {
    setScenarioState(s)
    setDriversState(SCENARIO_DEFAULTS[s])
  }

  const outputs = useMemo(() => computeOutputs(drivers), [drivers])

  return (
    <FinancialModelContext.Provider
      value={{
        scenario,
        setScenario,
        drivers,
        setDriver,
        setDrivers: setDriversBatch,
        outputs,
        resetToScenario,
      }}
    >
      {children}
    </FinancialModelContext.Provider>
  )
}

export function useFinancialModel() {
  const ctx = useContext(FinancialModelContext)
  if (!ctx) throw new Error('useFinancialModel must be used within FinancialModelProvider')
  return ctx
}
