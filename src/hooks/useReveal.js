import { useEffect, useRef, useState } from 'react';

export function useReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const handleMotionChange = (e) => {
      if (e.matches) setIsVisible(true);
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const node = ref.current;
    if (!node || isVisible) {
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }

    // Reveal immediately if already within or above the viewport on load/jump
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setIsVisible(true);
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: options.threshold ?? 0.1,
        rootMargin: options.rootMargin ?? '0px 0px -36px 0px',
      }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [isVisible, options.threshold, options.rootMargin]);

  return [ref, isVisible];
}
