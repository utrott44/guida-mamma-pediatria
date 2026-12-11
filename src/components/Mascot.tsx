import { MASCOT_MARKUP } from './mascotMarkup';

interface MascotProps {
  size?: number;
  className?: string;
  /** Testo alternativo; se omesso la mascotte è decorativa */
  label?: string;
}

/** Dottor Orsetto: orsetto con camice, specchietto frontale e stetoscopio */
export function Mascot({ size = 56, className, label }: MascotProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      // Markup statico interno al progetto (nessun input utente)
      dangerouslySetInnerHTML={{ __html: MASCOT_MARKUP }}
    />
  );
}
