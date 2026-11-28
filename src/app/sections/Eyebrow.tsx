export default function Eyebrow({ children, center = false }: { children: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-8 bg-accent" />
      <span className="text-accent text-xs font-bold tracking-[0.25em] uppercase">{children}</span>
      {center && <span className="h-px w-8 bg-accent" />}
    </div>
  );
}
