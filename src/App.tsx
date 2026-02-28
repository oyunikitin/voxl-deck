import { Routes, Route, Navigate } from 'react-router-dom'
import { NavigationBar } from './components/layout/NavigationBar'
import { SlideOverview } from './components/layout/SlideOverview'
import { useNavigation } from './context/NavigationContext'
import { Slide01Cover } from './slides/Slide01/Slide01Cover'
import { Slide02Summary } from './slides/Slide02/Slide02Summary'
import { Slide03Hook } from './slides/Slide03/Slide03Hook'
import { Slide04PainCreators } from './slides/Slide04/Slide04PainCreators'
import { Slide05PainDevs } from './slides/Slide05/Slide05PainDevs'
import { Slide06Solution } from './slides/Slide06/Slide06Solution'
import { Slide07AssetGraph } from './slides/Slide07/Slide07AssetGraph'
import { Slide08Walkthrough } from './slides/Slide08/Slide08Walkthrough'
import { Slide09WhyChain } from './slides/Slide09/Slide09WhyChain'
import { Slide10Differentiation } from './slides/Slide10/Slide10Differentiation'
import { Slide11Traction } from './slides/Slide11/Slide11Traction'
import { Slide12MarketMap } from './slides/Slide12/Slide12MarketMap'
import { Slide13TamSamSom } from './slides/Slide13/Slide13TamSamSom'
import { Slide14BusinessModel } from './slides/Slide14/Slide14BusinessModel'
import { Slide15UnitEcon } from './slides/Slide15/Slide15UnitEcon'
import { Slide16Financials } from './slides/Slide16/Slide16Financials'
import { Slide17MarketProjections } from './slides/Slide17/Slide17MarketProjections'
import { Slide18Roadmap } from './slides/Slide18/Slide18Roadmap'
import { Slide19Gtm } from './slides/Slide19/Slide19Gtm'
import { Slide20Flywheel } from './slides/Slide20/Slide20Flywheel'
import { Slide21FunnelsKpis } from './slides/Slide21/Slide21FunnelsKpis'
import { Slide22TeamAsk } from './slides/Slide22/Slide22TeamAsk'

export function App() {
  const { showOverview } = useNavigation()

  return (
    <>
      <NavigationBar />
      {showOverview && <SlideOverview />}
      <main style={{ paddingTop: 'var(--nav-height)', minHeight: '100vh' }}>
        <Routes>
          <Route path="/cover" element={<Slide01Cover />} />
          <Route path="/summary" element={<Slide02Summary />} />
          <Route path="/hook" element={<Slide03Hook />} />
          <Route path="/pain-creators" element={<Slide04PainCreators />} />
          <Route path="/pain-devs" element={<Slide05PainDevs />} />
          <Route path="/solution" element={<Slide06Solution />} />
          <Route path="/asset-graph" element={<Slide07AssetGraph />} />
          <Route path="/walkthrough" element={<Slide08Walkthrough />} />
          <Route path="/why-chain" element={<Slide09WhyChain />} />
          <Route path="/differentiation" element={<Slide10Differentiation />} />
          <Route path="/traction" element={<Slide11Traction />} />
          <Route path="/market-map" element={<Slide12MarketMap />} />
          <Route path="/tam-sam-som" element={<Slide13TamSamSom />} />
          <Route path="/business-model" element={<Slide14BusinessModel />} />
          <Route path="/unit-econ" element={<Slide15UnitEcon />} />
          <Route path="/financials" element={<Slide16Financials />} />
          <Route path="/market-projections" element={<Slide17MarketProjections />} />
          <Route path="/roadmap" element={<Slide18Roadmap />} />
          <Route path="/gtm" element={<Slide19Gtm />} />
          <Route path="/flywheel" element={<Slide20Flywheel />} />
          <Route path="/funnels-kpis" element={<Slide21FunnelsKpis />} />
          <Route path="/team-ask" element={<Slide22TeamAsk />} />
          <Route path="*" element={<Navigate to="/cover" replace />} />
        </Routes>
      </main>
    </>
  )
}
