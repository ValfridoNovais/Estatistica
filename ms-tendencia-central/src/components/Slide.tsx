import React from 'react';

interface SlideProps {
    isActive: boolean;
    children: React.ReactNode;
}

const Slide: React.FC<SlideProps> = ({ isActive, children }) => {
    return (
        <div
            className={`w-full h-full p-6 md:p-12 lg:p-20 flex flex-col justify-center transition-opacity duration-500 delay-150 ${isActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
        >
            {children}
        </div>
    );
};

export default Slide;
