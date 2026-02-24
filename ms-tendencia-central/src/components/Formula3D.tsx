import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface Formula3DProps {
    latex: string;
    className?: string;
    highlight?: boolean;
}

const Formula3D: React.FC<Formula3DProps> = ({ latex, className = '', highlight = false }) => {
    const html = katex.renderToString(latex, {
        throwOnError: false,
        displayMode: true,
    });

    return (
        <div className={`relative perspective-1000 ${className}`}>
            <div
                className={`
          inline-block p-8 rounded-2xl border border-slate-600/50 
          bg-slate-900/60 backdrop-blur-xl shadow-2xl
          transform transition-all duration-500 ease-out
          ${highlight ? 'ring-2 ring-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.3)] rotate-x-6 scale-105' : 'hover:scale-105 hover:rotate-y-6 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]'}
        `}
                style={{
                    transformStyle: 'preserve-3d',
                }}
            >
                <div
                    className="text-white text-4xl sm:text-5xl md:text-6xl font-math"
                    style={{
                        textShadow: '0 1px 0 #ccc, 0 2px 0 #c9c9c9, 0 3px 0 #bbb, 0 4px 0 #b9b9b9, 0 5px 0 #aaa, 0 6px 1px rgba(0,0,0,.1), 0 0 5px rgba(0,0,0,.1), 0 1px 3px rgba(0,0,0,.3), 0 3px 5px rgba(0,0,0,.2), 0 5px 10px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.2), 0 20px 20px rgba(0,0,0,.15)',
                        transform: 'translateZ(20px)'
                    }}
                    dangerouslySetInnerHTML={{ __html: html }}
                />
            </div>
        </div>
    );
};

export default Formula3D;
