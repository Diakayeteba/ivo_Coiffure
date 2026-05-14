import { useInView } from "@/hooks/useInView";

export default function FadeIn({ children, className = "", delay = 0 }) {
  const { ref, visible } = useInView();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
