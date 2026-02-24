import React, { useState, useEffect, useRef } from 'react';
import LogoSlot from './LogoSlot';
import NavControls from './NavControls';
import Slide from './Slide';

interface DeckProps {
    slides: React.ReactNode[];
}

const Deck: React.FC<DeckProps> = ({ slides }) => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const deckRef = useRef<HTMLDivElement>(null);

    const totalSlides = slides.length;

    const nextSlide = () => {
        if (currentSlideIndex < totalSlides - 1) {
            setCurrentSlideIndex(prev => prev + 1);
        }
    };

    const prevSlide = () => {
        if (currentSlideIndex > 0) {
            setCurrentSlideIndex(prev => prev - 1);
        }
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            deckRef.current?.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    };

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'f' || e.key === 'F') {
                toggleFullscreen();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentSlideIndex, totalSlides]);

    return (
        <div
            ref={deckRef}
            className="w-full h-full max-w-[1920px] aspect-video relative overflow-hidden bg-premium-gradient shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col"
            style={{
                width: '100vw',
                height: 'calc(100vw * 9 / 16)',
                maxHeight: '100vh',
                maxWidth: 'calc(100vh * 16 / 9)'
            }}
        >
            <LogoSlot />

            <div
                className="flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
            >
                {slides.map((slideContent, idx) => (
                    <div key={idx} className="flex-none w-full h-full relative">
                        <Slide isActive={currentSlideIndex === idx}>
                            {slideContent}
                        </Slide>
                    </div>
                ))}
            </div>

            <NavControls
                currentSlide={currentSlideIndex + 1}
                totalSlides={totalSlides}
                onNext={nextSlide}
                onPrev={prevSlide}
                onFullscreen={toggleFullscreen}
                isFullscreen={isFullscreen}
                isFirst={currentSlideIndex === 0}
                isLast={currentSlideIndex === totalSlides - 1}
            />
        </div>
    );
};

export default Deck;
