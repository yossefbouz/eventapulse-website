import {
  CSSProperties,
  PropsWithChildren,
  useCallback,
  useRef,
  useState,
} from "react";
import { useReducedMotion } from "motion/react";

type TiltGlareProps = PropsWithChildren<{
  className?: string;
  maxTilt?: number;
}>;

const idleState = { rx: 0, ry: 0, gx: 50, gy: 50, active: 0 };

export default function TiltGlare({ children, className, maxTilt = 7 }: TiltGlareProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(idleState);

  const handleMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (reduce || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      setState({
        rx: -(py - 0.5) * maxTilt * 2,
        ry: (px - 0.5) * maxTilt * 2,
        gx: px * 100,
        gy: py * 100,
        active: 1,
      });
    },
    [reduce, maxTilt],
  );

  const handleLeave = useCallback(() => {
    setState(idleState);
  }, []);

  return (
    <div
      ref={ref}
      className={`fx-tilt ${className ?? ""}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={
        {
          "--tilt-rx": `${state.rx.toFixed(2)}deg`,
          "--tilt-ry": `${state.ry.toFixed(2)}deg`,
          "--glare-x": `${state.gx.toFixed(1)}%`,
          "--glare-y": `${state.gy.toFixed(1)}%`,
          "--glare-o": state.active,
        } as CSSProperties
      }
    >
      <div className="fx-tilt__inner">
        {children}
        <span className="fx-tilt__glare" aria-hidden="true" />
      </div>
    </div>
  );
}
