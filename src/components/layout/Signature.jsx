import { useEffect, useState } from 'react';
import { commitMessages } from '../../data/signature';

export const INTERVAL = 2000;

/**
 * Rotates through commit messages. It holds still while hovered, and for
 * visitors who prefer reduced motion.
 */
export default function Signature() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % commitMessages.length), INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <p className="signature" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <code>
        git commit -m &quot;<span key={index} className="signature__message">{commitMessages[index]}</span>&quot;
      </code>
    </p>
  );
}
