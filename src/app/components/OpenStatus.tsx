import { useEffect, useState } from "react";
import { openStatus } from "../../data/company";

/** Estado del negocio (abierto o cerrado), recalculado cada minuto. */
export function useOpenStatus() {
  const [status, setStatus] = useState(() => openStatus());
  useEffect(() => {
    const timer = setInterval(() => setStatus(openStatus()), 60_000);
    return () => clearInterval(timer);
  }, []);
  return status;
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  const { open, text } = useOpenStatus();
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold ${className}`}>
      <span
        aria-hidden="true"
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${open ? "bg-[#22c55e] status-live" : "bg-[#9ca3af]"}`}
      />
      {text}
    </span>
  );
}
