import React from 'react';

const LogoSlot: React.FC = () => {
    return (
        <div className="absolute top-8 right-8 z-50 pointer-events-none">
            <div className="px-6 py-3 glass-panel rounded-lg flex items-center justify-center opacity-80 backdrop-blur-sm">
                <span className="text-sm font-bold tracking-widest text-slate-300">LOGO DA EMPRESA</span>
            </div>
        </div>
    );
};

export default LogoSlot;
