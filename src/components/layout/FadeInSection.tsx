interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /**
   * Kept for compatibility. Every section now runs its own GSAP scroll scene,
   * so this wrapper no longer animates and ships no animation library.
   */
  still?: boolean;
  ref?: React.Ref<HTMLElement>;
}

const BASE = "w-full min-h-screen flex flex-col items-center justify-center relative py-20";

export function FadeInSection({ children, className = "", id, ref }: FadeInSectionProps) {
  return (
    <section id={id} ref={ref} className={`${BASE} ${className}`}>
      {children}
    </section>
  );
}
