"use client";

import { animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type AnimatedNumberProps = {
  value: number;
  formatter: (num: number) => string;
  duration?: number;
  className?: string;
};

export function AnimatedNumber({ value, formatter, duration = 0.9, className }: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const previousValue = useRef(value);

  useEffect(() => {
    const controls = animate(previousValue.current, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => setDisplayValue(latest)
    });
    previousValue.current = value;
    return () => controls.stop();
  }, [value, duration]);

  return <span className={className}>{formatter(displayValue)}</span>;
}
