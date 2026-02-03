
import React, { useEffect, useRef, useState } from 'react';

interface AnimatedSectionProps {
    children: React.ReactNode;
    animation?: 'fade' | 'slide' | 'scale';
    delay?: number;
    stagger?: boolean;
    className?: string;
}

const AnimatedSection: React.FC<AnimatedSectionProps> = ({
    children,
    animation = 'fade',
    delay = 0,
    stagger = false,
    className = ''
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            {
                threshold: 0.1,
                rootMargin: '50px'
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    const getAnimationClass = () => {
        if (!isVisible) return 'opacity-0';

        switch (animation) {
            case 'slide':
                return 'animate-slide-up';
            case 'scale':
                return 'animate-scale-in';
            case 'fade':
            default:
                return 'animate-fade-in';
        }
    };

    return (
        <div
            ref={ref}
            className={`${getAnimationClass()} ${className}`}
            style={{ animationDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default AnimatedSection;
