import { useEffect } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  repeat?: boolean;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -40px 0px', repeat = true } = options;

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            // Apply delay via CSS rather than setTimeout to avoid state bugs
            if (el.dataset.delay) {
              el.style.transitionDelay = `${el.dataset.delay}ms`;
            }
            el.classList.add('revealed');

            if (!repeat) {
              observer.unobserve(el);
            }
          } else if (repeat) {
            el.classList.remove('revealed');
            // Remove delay when scrolling out so it fades out immediately 
            el.style.transitionDelay = '0ms';
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold, rootMargin, repeat]);
}
