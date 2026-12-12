import { useCallback, useEffect, useState } from 'react';
import { isSymptomId, SCHEDE_NASCOSTE, type SymptomId } from '../data/symptoms';
import { isGuidaId, type GuidaId } from '../data/guide';

export type Tab = 'sintomi' | 'crescita' | 'latte';

export type Route =
  | { name: 'sintomi' }
  | { name: 'schede'; id: SymptomId }
  | { name: 'crescita' }
  | { name: 'latte' }
  | { name: 'info' }
  | { name: 'guida'; id: GuidaId };

/** Hash router minimale: #/sintomi, #/schede/febbre,pancia, #/crescita, #/latte, #/info, #/guida/... (il vecchio #/pediatra porta a #/sintomi) */
export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [head, arg, arg2] = parts;
  switch (head) {
    case 'crescita':
    case 'latte':
    case 'info':
      return { name: head };
    case 'guida':
      return arg && isGuidaId(arg) ? { name: 'guida', id: arg } : { name: 'sintomi' };
    case 'schede':
    case 'scheda': {
      // Una sola scheda per volta; i vecchi link multipli (#/schede/febbre,respiro) aprono la prima scheda valida
      const first = (arg ?? '')
        .split(',')
        .map((s) => decodeURIComponent(s))
        .find(isSymptomId);
      void arg2;
      return first ? { name: 'schede', id: first } : { name: 'sintomi' };
    }
    default:
      return { name: 'sintomi' };
  }
}

export const sheetHash = (id: SymptomId) => `#/schede/${id}`;

/** Vecchi link #/pediatra (tab rimossa): reindirizza alla home sintomi */
const OLD_PEDIATRA = /^#\/?pediatra\/?$/;
const normalizeHash = () => {
  if (OLD_PEDIATRA.test(window.location.hash)) history.replaceState(null, '', '#/sintomi');
  // Vecchi link a schede nascoste (es. #/schede/bronchiolite, #/scheda/laringite) -> scheda sostitutiva
  const m = window.location.hash.match(/^#\/?(schede|scheda)\/(.+)$/);
  if (m) {
    const [ids, active] = m[2].split('/');
    const map = (s: string) => {
      const d = decodeURIComponent(s);
      return (SCHEDE_NASCOSTE as Record<string, string | undefined>)[d] ?? d;
    };
    void active;
    // vecchi link multipli: resta solo la prima scheda
    const first = ids.split(',').map(map).find((s) => isSymptomId(s)) ?? '';
    const next = first ? '#/schede/' + first : '#/sintomi';
    if (next !== window.location.hash) history.replaceState(null, '', next);
  }
};

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => {
    normalizeHash();
    return parseHash(window.location.hash);
  });

  useEffect(() => {
    const onChange = () => {
      normalizeHash();
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((hash: string, opts?: { replace?: boolean }) => {
    if (opts?.replace) {
      history.replaceState(null, '', hash);
      setRoute(parseHash(hash));
    } else if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
  }, []);

  return { route, navigate };
}

export const tabOf = (r: Route): Tab | null =>
  r.name === 'info' ? null : r.name === 'schede' || r.name === 'guida' ? 'sintomi' : r.name;
