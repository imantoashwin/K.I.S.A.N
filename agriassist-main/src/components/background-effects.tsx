
'use client';

import { useState, useEffect } from 'react';

const createStars = (n: number) => {
    return [...Array(n)].map(() => ({
        top: `${Math.random() * 100}vh`,
        left: `${Math.random() * 100}vw`,
        animationDuration: `${Math.random() * 240 + 60}s`, // 1 to 5 minutes
        animationDelay: `${Math.random() * 10}s`,
        className: Math.random() > 0.5 ? 'h-px w-px' : 'h-[2px] w-[2px]',
    }));
};

export const BackgroundEffects = () => {
    const [stars, setStars] = useState<any[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        setStars(createStars(25));
    }, []);

    if (!isClient) {
        return null;
    }

    return (
        <>
            <div className="fixed left-0 top-0 -z-10 h-full w-full overflow-hidden">
              {stars.map((star, i) => (
                  <svg
                    key={i}
                    className={`absolute text-white opacity-0 ${star.className}`}
                    style={{
                        top: star.top,
                        left: star.left,
                        animationName: 'twinkle',
                        animationTimingFunction: 'ease-in-out',
                        animationIterationCount: 'infinite',
                        animationDirection: 'alternate',
                        animationDuration: star.animationDuration,
                        animationDelay: star.animationDelay,
                    }}
                    viewBox="0 0 512 512"
                    fill="currentColor"
                  >
                    <path d="M256 7.9c-3.9 0-7.7 1.5-10.6 4.4L10.6 247.1c-5.9 5.9-5.9 15.4 0 21.2l234.8 234.8c5.9 5.9 15.4 5.9 21.2 0L496.4 268.3c5.9-5.9 5.9-15.4 0-21.2L266.6 12.3c-2.9-2.9-6.7-4.4-10.6-4.4z"/>
                  </svg>
              ))}
            </div>
        </>
    );
};
