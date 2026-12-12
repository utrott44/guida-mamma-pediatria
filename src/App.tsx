import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SymptomsScreen } from './screens/SymptomsScreen';
import { SheetsScreen } from './screens/SheetsScreen';
import { GrowthScreen } from './screens/GrowthScreen';
import { MilkScreen } from './screens/MilkScreen';
import { PediatraScreen } from './screens/PediatraScreen';
import { InfoScreen } from './screens/InfoScreen';
import { GuideScreen } from './screens/GuideScreen';
import { PediatraModal } from './components/PediatraModal';
import { sheetsHash, tabOf, useHashRoute, type Tab } from './hooks/useHashRoute';
import { SYMPTOMS, TRUST_TEXT, type SymptomId } from './data/symptoms';

export default function App() {
  const { route, navigate } = useHashRoute();
  const [selected, setSelected] = useState<SymptomId[]>([]);

  // Se si arriva da un link condiviso (#/schede/...), sincronizza la selezione
  useEffect(() => {
    if (route.name === 'schede') setSelected(route.ids);
  }, [route]);

  // Torna in cima a ogni cambio di schermata
  const screenKey = route.name;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screenKey]);

  const toggle = useCallback((id: SymptomId) => {
    setSelected((cur) => {
      const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
      // ordine stabile come nella griglia
      return SYMPTOMS.map((s) => s.id).filter((s) => next.includes(s));
    });
  }, []);

  const goTab = (t: Tab) => navigate(`#/${t}`);

  return (
    <div className="app">
      <a className="skip" href="#main">
        Vai al contenuto
      </a>
      <Header onHome={() => goTab('sintomi')} onInfo={() => navigate('#/info')} />
      <main id="main" className="app-main" key={route.name}>
        {route.name === 'sintomi' && (
          <SymptomsScreen
            selected={selected}
            onToggle={toggle}
            onClear={() => setSelected([])}
            onOpen={() => selected.length && navigate(sheetsHash(selected))}
            onGo={navigate}
          />
        )}
        {route.name === 'schede' && (
          <SheetsScreen ids={route.ids} active={route.active} onNavigate={navigate} onBack={() => goTab('sintomi')} />
        )}
        {route.name === 'crescita' && <GrowthScreen />}
        {route.name === 'latte' && <MilkScreen />}
        {route.name === 'pediatra' && <PediatraScreen onInfo={() => navigate('#/info')} />}
        {route.name === 'info' && <InfoScreen />}
        {route.name === 'guida' && <GuideScreen id={route.id} onBack={() => goTab('sintomi')} />}
      </main>
      <footer className="app-foot">
        <p>{TRUST_TEXT}</p>
      </footer>
      <BottomNav active={tabOf(route)} onSelect={goTab} />
      <PediatraModal />
    </div>
  );
}
