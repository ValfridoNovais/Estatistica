import React from 'react';
import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';

interface NavControlsProps {
    currentSlide: number;
    totalSlides: number;
    onNext: () => void;
    onPrev: () => void;
    onFullscreen: () => void;
    isFullscreen: boolean;
    isFirst: boolean;
    isLast: boolean;
}

const NavControls: React.FC<NavControlsProps> = ({
    currentSlide,
    totalSlides,
    onNext,
    onPrev,
    onFullscreen,
    isFullscreen,
    isFirst,
    isLast,
}) => {
    return (
        <div className="absolute bottom-6 left-0 w-full px-8 flex justify-between items-center z-50">
            <div className="flex space-x-3">
                <button
                    onClick={onPrev}
                    disabled={isFirst}
                    className="p-3 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Slide Anterior"
                >
                    <ChevronLeft size={24} />
                </button>
                <button
                    onClick={onNext}
                    disabled={isLast}
                    className="p-3 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    aria-label="Próximo Slide"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            <div className="text-slate-400 font-mono text-sm bg-black/40 px-4 py-1.5 rounded-full border border-white/10 flex items-center space-x-2">
                <span>Slide</span>
                <span className="text-white font-bold">{currentSlide}</span>
                <span>/</span>
                <span>{totalSlides}</span>
            </div>

            <button
                onClick={onFullscreen}
                className="px-4 py-2.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold flex items-center gap-2 transition-all"
                aria-label="Tela Cheia"
            >
                {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                {isFullscreen ? 'Sair Tela Cheia' : 'Tela Cheia'}
            </button>
        </div>
    );
};

export default NavControls;
