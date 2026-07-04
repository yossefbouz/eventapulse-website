import {
  CSSProperties,
  PropsWithChildren,
  useCallback,
  useRef,
  useState,
} from "react";
import { useReducedMotion } from "motion/react";

type MagnetProps = PropsWithChildren<{
  strength?: number;
  className?: string;
}>;

export default function Magnet({ children, strength = 0.35, className }: MagnetProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (reduce || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      setOffset({ x: relX * strength, y: relY * strength });
    },
    [reduce, strength],
  );

  const handleLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={ref}
      className={`fx-magnet ${className ?? ""}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        {
          "--magnet-x": `${offset.x}px`,
          "--magnet-y": `${offset.y}px`,
        } as CSSProperties
      }
    >
      <div className="fx-magnet__inner">{children}</div>
    </div>
  );
}
