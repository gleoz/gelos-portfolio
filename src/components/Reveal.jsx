import { useEffect, useRef, useState } from 'react';

const Reveal = ({ children }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the element is visible on screen
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Optional: Stop observing once it's visible (so it doesn't fade out again)
          observer.unobserve(ref.current);
        }
      },
      {
        threshold: 0.15, // Trigger when 15% of the component is visible
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.disconnect();
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(75px)',
        transition: 'opacity 1s ease-out, transform 1s ease-out',
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
};

export default Reveal;