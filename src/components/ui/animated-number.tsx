import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

/** A number that springs to each new value. */
export function AnimatedNumber({ value }: { value: number }) {
  const spring = useSpring(value, { stiffness: 90, damping: 20 });
  const text = useTransform(spring, (v) => Math.round(v).toLocaleString('en-US'));
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);
  return <motion.span>{text}</motion.span>;
}
