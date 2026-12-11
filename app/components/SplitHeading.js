'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from './SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

/**
 * Accessible word-by-word masked heading reveal.
 * - Preserves a single unsplit accessible name via .sr-only for assistive tech.
 * - Hides decorative split word spans with aria-hidden="true".
 * - Stays 100% visible without JS and bypasses animation under prefers-reduced-motion.
 */
export default function SplitHeading({
  as: Tag = 'h2',
  segments,
  text,
  className = '',
  mode = 'scroll',
}) {
  const headingRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  const normalizedSegments = segments
    ? segments
    : [{ text: text || '', className: '' }];

  const plainText = normalizedSegments.map((seg) => seg.text).join('');

  useEffect(() => {
    if (mode !== 'scroll' || prefersReducedMotion || !headingRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const words = headingRef.current.querySelectorAll('[data-split-word]');
      if (!words.length) return;

      gsap.from(words, {
        yPercent: 40,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.03,
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 92%',
          once: true,
        },
      });
    }, headingRef);

    return () => ctx.revert();
  }, [mode, prefersReducedMotion]);

  let wordCounter = 0;

  return (
    <Tag ref={headingRef} className={className}>
      <span className="sr-only">{plainText}</span>
      <span aria-hidden="true" className="split-heading-visual">
        {normalizedSegments.map((segment, segIdx) => {
          const tokens = segment.text.split(/(\s+)/);
          return tokens.map((token, tokIdx) => {
            if (!token) return null;
            if (/^\s+$/.test(token)) {
              return <span key={`sp-${segIdx}-${tokIdx}`}>{' '}</span>;
            }
            const key = `w-${segIdx}-${tokIdx}-${wordCounter++}`;
            return (
              <span className="split-word-mask" key={key}>
                <span
                  data-split-word=""
                  className={`split-word-inner ${segment.className || ''}`.trim()}
                >
                  {token}
                </span>
              </span>
            );
          });
        })}
      </span>
    </Tag>
  );
}
