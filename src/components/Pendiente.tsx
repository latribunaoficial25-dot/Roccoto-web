import type { ReactNode } from "react";
import { BORRADOR } from "../lib/util";

/** Marcador visible solo en la vista previa (borrador). En la versión pública no se renderiza. */
export function Pendiente({ children, className = "" }: { children: ReactNode; className?: string }) {
  if (!BORRADOR) return null;
  return (
    <div className={`pendiente ${className}`} role="note">
      <strong className="mr-1">Pendiente:</strong>
      {children}
    </div>
  );
}
