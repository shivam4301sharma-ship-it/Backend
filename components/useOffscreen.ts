import { useEffect, useRef, useState } from 'react';

/** True while the element is out of view, so its animation can stop. */
export function useOffscreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [off, setOff] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([x]) => setOff(!x.isIntersecting));
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);
  return [ref, off] as const;
}
