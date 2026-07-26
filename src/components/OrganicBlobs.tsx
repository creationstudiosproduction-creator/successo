/** Formas orgánicas flotantes de fondo (sustituyen los círculos estáticos). */
export function OrganicBlobs({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -left-24 top-10 h-72 w-72 animate-float-slow bg-leaf-soft/40 blur-3xl [border-radius:62%_38%_46%_54%/48%_56%_44%_52%]" />
      <div className="absolute -right-16 top-1/3 h-96 w-96 animate-drift bg-leaf/20 blur-3xl [border-radius:38%_62%_57%_43%/54%_42%_58%_46%]" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 animate-float-slow bg-accent/30 blur-3xl [border-radius:55%_45%_35%_65%/40%_60%_40%_60%] [animation-delay:-4s]" />
    </div>
  );
}