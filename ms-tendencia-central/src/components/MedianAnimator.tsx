import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface MedianAnimatorProps {
    initialData: number[];
    mode: 'odd' | 'even';
}

const MedianAnimator: React.FC<MedianAnimatorProps> = ({ initialData, mode }) => {
    const [data, setData] = useState<{ id: string; value: number }[]>([]);
    const [sortedData, setSortedData] = useState<{ id: string; value: number }[]>([]);
    const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0); // 0: init, 1: sorting, 2: sorted, 3: trimming, 4: done

    const [activeSortIndex, setActiveSortIndex] = useState<number | null>(null);

    // Trimming states
    const [leftTrimIndex, setLeftTrimIndex] = useState(-1);
    const [rightTrimIndex, setRightTrimIndex] = useState(initialData.length);

    // Initialize
    useEffect(() => {
        reset();
    }, [initialData]);

    const reset = () => {
        const items = initialData.map((val, idx) => ({ id: `chip-${idx}`, value: val }));
        setData(items);
        setSortedData([]);
        setStep(0);
        setActiveSortIndex(null);
        setLeftTrimIndex(-1);
        setRightTrimIndex(initialData.length);
    };

    const startSortSequence = async () => {
        if (step !== 0) return;
        setStep(1);

        // Sort array virtually to follow sequence
        const sortedVirtual = [...data].sort((a, b) => a.value - b.value);

        // Move one by one
        let currentSorted: { id: string; value: number }[] = [];

        for (let i = 0; i < sortedVirtual.length; i++) {
            const item = sortedVirtual[i];

            // Find index in current data array to highlight
            const idxInData = data.findIndex(d => d.id === item.id);
            setActiveSortIndex(idxInData);

            await new Promise(resolve => setTimeout(resolve, 800)); // Slower: 500 -> 800

            // Move to sorted array
            currentSorted.push(item);
            setSortedData([...currentSorted]);
            setActiveSortIndex(null);
            await new Promise(resolve => setTimeout(resolve, 400)); // Slower: 200 -> 400
        }

        setData([]);
        setStep(2); // State "Sorted" - Wait for user to trigger trimming
    };

    const runTrimStep = async () => {
        if (step !== 2 && step !== 3) return;
        setStep(3); // State "Trimming"

        const fullSortedArray = sortedData;
        let l = leftTrimIndex === -1 ? 0 : leftTrimIndex + 1;
        let r = rightTrimIndex === fullSortedArray.length ? fullSortedArray.length - 1 : rightTrimIndex - 1;

        const targetRemains = mode === 'odd' ? 1 : 2;

        if (r - l + 1 > targetRemains) {
            setLeftTrimIndex(l);
            setRightTrimIndex(r);

            // If the next step would reach the target, mark as finishing
            if ((r - 1) - (l + 1) + 1 <= targetRemains) {
                // Wait a bit and then show final result or wait for one more click?
                // User said "desmarcar os numeros pra colocar o central em destaque deve ser a comando"
                // So we just do one pair per click.
            }
        } else {
            setStep(4); // Done
        }
    };

    const n = initialData.length;
    const isOdd = mode === 'odd';
    const medianPosition = isOdd ? (n + 1) / 2 : null;

    // Calculate final numbers
    const sortedValues = [...initialData].sort((a, b) => a - b);
    const finalMedian = isOdd
        ? sortedValues[Math.floor(n / 2)]
        : (sortedValues[Math.floor(n / 2) - 1] + sortedValues[Math.floor(n / 2)]) / 2;

    return (
        <div className="flex flex-col h-full w-full">

            {/* Dynamic Header */}
            <div className="text-center h-28 flex flex-col justify-center mb-4">
                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.p key="init" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-3xl text-slate-300">
                            Temos {n} valores. Clique em "Ordenar" para começar.
                        </motion.p>
                    )}
                    {step === 1 && (
                        <motion.p key="sorting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-3xl text-amber-400 font-bold">
                            Ordenando valores de forma crescente...
                        </motion.p>
                    )}
                    {step === 2 && (
                        <motion.p key="sorted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-3xl text-sky-400 font-bold">
                            Conjunto Ordenado. Agora, vamos descartar os extremos.
                        </motion.p>
                    )}
                    {step === 3 && (
                        <motion.p key="trimming" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-3xl text-sky-300 italic">
                            Descartando o menor e o maior valor atual...
                        </motion.p>
                    )}
                    {step === 4 && (
                        <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl text-emerald-400 font-bold">
                            {isOdd ? (
                                <span>Posição = (n + 1) / 2 = {medianPosition}ª posição &rarr; Md = {finalMedian}</span>
                            ) : (
                                <span>Md = ({sortedValues[Math.floor(n / 2) - 1]} + {sortedValues[Math.floor(n / 2)]}) / 2 = {finalMedian}</span>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Animation Arena */}
            <div className="relative w-full h-[400px] flex flex-col justify-center items-center">

                {/* Top Row: Unsorted Data */}
                <div className="h-[120px] w-full flex justify-center gap-4 relative">
                    <AnimatePresence>
                        {data.map((item, idx) => {
                            // Check if this item is currently moved to sorted
                            const isMoved = sortedData.find(s => s.id === item.id);
                            if (isMoved) return null;

                            const isHighlight = activeSortIndex === idx;

                            return (
                                <motion.div
                                    layout
                                    layoutId={item.id}
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{
                                        opacity: 1,
                                        scale: isHighlight ? 1.3 : 1,
                                        y: isHighlight ? -30 : 0,
                                        zIndex: isHighlight ? 20 : 1
                                    }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                    className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-3xl md:text-4xl font-bold rounded-2xl text-white shadow-xl
                                ${isHighlight ? 'bg-gradient-to-br from-indigo-500 to-indigo-700 border-4 border-indigo-300 shadow-[0_0_30px_rgba(99,102,241,0.7)]' : 'bg-slate-700 border-2 border-slate-600'}
                            `}
                                >
                                    {item.value}
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>
                </div>

                {/* Bottom Row: Sorted Data */}
                <div className="h-[140px] w-full flex justify-center gap-4 relative mt-12">
                    <AnimatePresence>
                        {sortedData.map((item, idx) => {
                            const isTrimmed = (leftTrimIndex !== -1 && idx <= leftTrimIndex) || (rightTrimIndex !== initialData.length && idx >= rightTrimIndex);
                            const isMedian = step === 4 && !isTrimmed;

                            return (
                                <motion.div
                                    layout
                                    layoutId={item.id}
                                    key={item.id}
                                    initial={{ opacity: 0, y: -80 }}
                                    animate={{
                                        opacity: isTrimmed ? 0.3 : 1,
                                        scale: isMedian ? 1.4 : (isTrimmed ? 0.7 : 1),
                                        y: isMedian ? -20 : 0
                                    }}
                                    transition={{ type: "spring", stiffness: 200, damping: 25 }}
                                    className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center text-3xl md:text-4xl font-bold rounded-2xl text-white shadow-xl transition-all duration-700
                                ${isMedian ? 'bg-gradient-to-br from-emerald-500 to-emerald-700 border-4 border-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.9)] z-20'
                                            : isTrimmed ? 'bg-slate-800 border-slate-700 text-slate-500 line-through decoration-red-600 decoration-[6px]'
                                                : 'bg-indigo-600 border-2 border-indigo-400'}
                            `}
                                >
                                    {item.value}
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>
                </div>

            </div>

            {/* Controls */}
            <div className="mt-auto flex justify-center gap-8 pb-16">
                {step === 0 && (
                    <button
                        onClick={startSortSequence}
                        className="px-10 py-5 rounded-2xl font-bold text-2xl text-white bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:-translate-y-1 transition-all"
                    >
                        1. Ordenar Dados
                    </button>
                )}

                {(step === 2 || step === 3) && (
                    <button
                        onClick={runTrimStep}
                        className="px-10 py-5 rounded-2xl font-bold text-2xl text-white bg-sky-600 hover:bg-sky-500 shadow-[0_0_20px_rgba(14,165,233,0.5)] hover:-translate-y-1 transition-all animate-pulse"
                    >
                        2. Eliminar Extremos
                    </button>
                )}

                {(step === 4) && (
                    <button
                        onClick={reset}
                        className="px-10 py-5 rounded-2xl font-bold text-2xl text-white bg-slate-700 hover:bg-slate-600 border-2 border-slate-500 hover:-translate-y-1 transition-all"
                    >
                        Reiniciar
                    </button>
                )}
            </div>

        </div>
    );
};

export default MedianAnimator;
