import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SymptomsScreen } from './screens/SymptomsScreen';
import { SheetsScreen } from './screens/SheetsScreen';
import { GrowthScreen } from './screens/GrowthScreen';
import { MilkScreen } from './screens/MilkScreen';
import { InfoScreen } from './screens/InfoScreen';
import { GuideScreen } from './screens/GuideScreen';
import { PediatraModal } from './components/PediatraModal';
import { sheetHash, tabOf, useHashRoute, type Tab } from './hooks/useHashRoute';
import { CATEGORIE, FOOTER_FONTI, type CategoriaId, type SymptomId } from './data/symptoms';

const CAT_KEY = 'bimbio.categoria.v1';

export default function App() {
  const { route, navigate } = useHashRoute();
  // Categoria scelta in home: resta in App (e in sessionStorage) così tornando da una scheda non si riparte da "Più frequenti"
  const [cat, setCat] = useState<CategoriaId>(() => {
    try {
      const v = sessionStorage.getItem(CAT_KEY);
      return CATEGORIE.some((c) => c.id === v) ? (v as CategoriaId) : 'frequenti';
    } catch {
      return 'frequenti';
    }
  });
  const changeCat = useCallback((c: CategoriaId) => {
    setCat(c);
    try {
      sessionStorage.setItem(CAT_KEY, c);
    } catch {
      /* ignora */
    }
  }, []);

  // Torna in cima a ogni cambio di schermata
  const screenKey = route.name;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screenKey]);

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
            onOpenSheet={(id: SymptomId) => navigate(sheetHash(id))}
            onGo={navigate}
            cat={cat}
            onCat={changeCat}
          />
        )}
        {route.name === 'schede' && (
          <SheetsScreen id={route.id} onBack={() => goTab('sintomi')} />
        )}
        {route.name === 'crescita' && <GrowthScreen />}
        {route.name === 'latte' && <MilkScreen />}
        {route.name === 'info' && <InfoScreen onBack={() => goTab('sintomi')} />}
        {route.name === 'guida' && <GuideScreen id={route.id} onBack={() => goTab('sintomi')} />}
      </main>
      <footer className="app-foot">
        <p>{FOOTER_FONTI}</p>
      </footer>
      <BottomNav active={tabOf(route)} onSelect={goTab} />
      <PediatraModal />
    </div>
  );
}
