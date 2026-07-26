/** Formas orgánicas flotantes de fondo (sustituyen los círculos estáticos). */
export function OrganicBlobs({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="scroll-drift absolute -left-24 top-10 h-72 w-72 animate-float-slow bg-leaf-200/60 blur-3xl [border-radius:62%_38%_46%_54%/48%_56%_44%_52%]" />
      <div className="scroll-parallax-soft absolute -right-16 top-1/3 h-96 w-96 animate-drift bg-leaf-400/20 blur-3xl [border-radius:38%_62%_57%_43%/54%_42%_58%_46%]" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 animate-float-slow bg-[color:var(--lime-accent)]/25 blur-3xl [border-radius:55%_45%_35%_65%/40%_60%_40%_60%] [animation-delay:-4s]" />
      <div className="scroll-drift absolute -bottom-10 right-1/4 hidden h-52 w-52 bg-[color:var(--ember-soft)]/35 blur-3xl [border-radius:48%_52%_60%_40%/45%_55%_45%_55%] sm:block" />
    </div>
  );
}