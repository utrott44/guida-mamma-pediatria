import { useCallback, useEffect, useState } from 'react';
import { isSymptomId, SCHEDE_NASCOSTE, type SymptomId } from '../data/symptoms';
import { isGuidaId, type GuidaId } from '../data/guide';

export type Tab = 'sintomi' | 'crescita' | 'latte';

export type Route =
  | { name: 'sintomi' }
  | { name: 'schede'; ids: SymptomId[]; active: SymptomId }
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
    case 'schede': {
      const ids = (arg ?? '')
        .split(',')
        .map((s) => decodeURIComponent(s))
        .filter(isSymptomId)
        .filter((v, i, a) => a.indexOf(v) === i);
      if (ids.length === 0) return { name: 'sintomi' };
      const active = arg2 && isSymptomId(arg2) && ids.includes(arg2) ? arg2 : ids[0];
      return { name: 'schede', ids, active };
    }
    default:
      return { name: 'sintomi' };
  }
}

export const sheetsHash = (ids: SymptomId[], active?: SymptomId) =>
  `#/schede/${ids.join(',')}${active && active !== ids[0] ? `/${active}` : ''}`;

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
    const newIds = ids.split(',').map(map).filter((v, i, a) => a.indexOf(v) === i).join(',');
    const newActive = active ? map(active) : undefined;
    const next = '#/schede/' + newIds + (newActive ? '/' + newActive : '');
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
