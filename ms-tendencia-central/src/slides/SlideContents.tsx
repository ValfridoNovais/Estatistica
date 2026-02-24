import Formula3D from '../components/Formula3D';
import MedianAnimator from '../components/MedianAnimator';
import EChartPanel from '../components/EChartPanel';

// ECharts Configurations
const meanOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis' },
    grid: { left: '10%', right: '10%', bottom: '15%', top: '10%' },
    xAxis: {
        type: 'category',
        data: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        axisLabel: { color: '#cbd5e1' },
        axisLine: { lineStyle: { color: '#475569' } }
    },
    yAxis: {
        type: 'value',
        axisLabel: { color: '#cbd5e1' },
        splitLine: { lineStyle: { color: '#334155', type: 'dashed' } }
    },
    animationDuration: 2000,
    animationEasing: 'cubicOut',
    series: [{
        data: [
            { value: 10, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 10, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 7, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 12, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 11, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 8, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 9, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 8, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 9, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 6, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 9, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 25, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#f87171' }, { offset: 1, color: '#ef4444' }] } } }
        ],
        type: 'bar',
        barWidth: '60%',
        animationDelay: function (idx) {
            return idx * 100;
        },
        itemStyle: {
            borderRadius: [8, 8, 0, 0],
            shadowBlur: 10,
            shadowColor: 'rgba(0,0,0,0.3)',
            shadowOffsetX: 2,
            shadowOffsetY: 2
        },
        markLine: {
            symbol: 'none',
            data: [{ type: 'average', name: 'Média (10.33)' }],
            lineStyle: { color: '#f59e0b', width: 3, type: 'solid' },
            label: { color: '#fcd34d', formatter: 'Média', position: 'end', fontWeight: 'bold' }
        }
    }]
};

const modeOption = {
    backgroundColor: 'transparent',
    title: { text: 'Ocorrências por Tipo de Crime', textStyle: { color: '#cbd5e1', fontSize: 16 }, left: 'center', top: 0 },
    tooltip: { trigger: 'axis' },
    grid: { left: '10%', right: '10%', bottom: '15%', top: '15%' },
    xAxis: {
        type: 'category',
        data: ['Furto', 'Roubo', 'Homicídio', 'Tráfico', 'Dano'],
        axisLabel: { color: '#cbd5e1', fontSize: 14 }
    },
    yAxis: {
        type: 'value',
        axisLabel: { color: '#cbd5e1' },
        splitLine: { lineStyle: { color: '#334155', type: 'dashed' } }
    },
    animationDuration: 2000,
    animationEasing: 'cubicOut',
    series: [{
        data: [
            { value: 45, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 45, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#fbbf24' }, { offset: 1, color: '#f59e0b' }] }, borderWidth: 2, borderColor: '#fbbf24' } },
            { value: 12, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } },
            { value: 45, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#fbbf24' }, { offset: 1, color: '#f59e0b' }] }, borderWidth: 2, borderColor: '#fbbf24' } },
            { value: 20, itemStyle: { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: '#a5b4fc' }, { offset: 1, color: '#6366f1' }] } } }
        ],
        type: 'bar',
        barWidth: '50%',
        animationDelay: function (idx) {
            return idx * 100;
        },
        itemStyle: {
            borderRadius: [8, 8, 0, 0],
            shadowBlur: 10,
            shadowColor: 'rgba(0,0,0,0.3)',
            shadowOffsetX: 2,
            shadowOffsetY: 2
        },
    }]
};

export const slides = [
    // SLIDE 1: Capa
    <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="mb-6 p-6 bg-indigo-500/20 rounded-full inline-block shadow-[0_0_30px_rgba(99,102,241,0.3)]">
            <svg className="w-20 h-20 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
        </div>
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Estatística <span className="text-gradient">Aplicada</span>
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-300 mb-6 tracking-wide uppercase">
            Medidas de Tendência Central
        </h2>
        <p className="text-2xl text-slate-400 font-light max-w-4xl mt-4">
            CEFS I 2025: Média, Mediana e Moda na análise de dados operacionais e representatividade estatística.
        </p>
    </div>,

    <div className="flex flex-col h-full w-full relative">
        <h2 className="slide-title">Objetivos de Aprendizagem</h2>

        <div className="glass-panel rounded-3xl p-8 lg:p-12 mt-4 lg:mt-10 w-full mx-auto max-w-[90%] lg:max-w-[80%] relative z-10 shadow-2xl overflow-y-auto">
            <p className="text-2xl text-slate-300 mb-10 leading-relaxed border-b border-white/10 pb-6 font-light">
                Ao final desta unidade, os discentes do CEFS I serão capazes de:
            </p>
            <ul className="space-y-8 text-2xl text-white font-medium">
                <li className="flex items-start bg-slate-800/50 p-4 rounded-xl">
                    <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-indigo-500 text-white font-bold mr-6 mt-1 shadow-lg shadow-indigo-500/30">1</span>
                    <span><strong>Definir</strong> e diferenciar Média, Mediana e Moda aplicadas à rotina de planejamento.</span>
                </li>
                <li className="flex items-start bg-slate-800/50 p-4 rounded-xl">
                    <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-emerald-500 text-white font-bold mr-6 mt-1 shadow-lg shadow-emerald-500/30">2</span>
                    <span><strong>Calcular</strong> o valor representativo central de séries estatísticas.</span>
                </li>
                <li className="flex items-start bg-slate-800/50 p-4 rounded-xl">
                    <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 text-white font-bold mr-6 mt-1 shadow-lg shadow-amber-500/30">3</span>
                    <span><strong>Interpretar</strong> dados atípicos (<em className="text-amber-300">outliers</em>) na assimetria de casos criminais.</span>
                </li>
            </ul>
        </div>
    </div>,

    <div className="flex flex-col h-full relative pt-4">
        <h2 className="slide-title">O Que São?</h2>

        <div className="flex flex-col h-full justify-center mt-16 w-full max-w-[90%] mx-auto">
            <p className="text-3xl text-slate-300 mb-16 text-center leading-relaxed font-light">
                Mostram o valor representativo em torno do qual os dados tendem a se agrupar, com maior ou menor frequência.
            </p>

            <div className="grid grid-cols-3 gap-10">
                <div className="glass-panel p-10 rounded-3xl flex flex-col items-center text-center border-t-8 border-t-indigo-500 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)] transition-all duration-300">
                    <div className="text-6xl mb-8 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">🧮</div>
                    <h3 className="text-3xl font-bold text-white mb-4">Média</h3>
                    <p className="text-slate-400 text-xl font-medium">A concentração dos dados. Usada em distribuições uniformes.</p>
                </div>

                <div className="glass-panel p-10 rounded-3xl flex flex-col items-center text-center border-t-8 border-t-emerald-500 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(16,185,129,0.2)] transition-all duration-300">
                    <div className="text-6xl mb-8 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">⚖️</div>
                    <h3 className="text-3xl font-bold text-white mb-4">Mediana</h3>
                    <p className="text-slate-400 text-xl font-medium">A posição exata que divide um conjunto ao meio. Resiste a extremos.</p>
                </div>

                <div className="glass-panel p-10 rounded-3xl flex flex-col items-center text-center border-t-8 border-t-amber-500 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(245,158,11,0.2)] transition-all duration-300">
                    <div className="text-6xl mb-8 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">👑</div>
                    <h3 className="text-3xl font-bold text-white mb-4">Moda</h3>
                    <p className="text-slate-400 text-xl font-medium">A frequência ou característica mais comum dentro do fenômeno.</p>
                </div>
            </div>
        </div>
    </div>,

    <div className="h-full relative flex flex-col pt-4">
        <h2 className="slide-title">1. A Média Aritmética</h2>

        <div className="grid grid-cols-2 gap-16 items-center h-full pt-20 w-full max-w-[95%] mx-auto">
            <div className="pr-8">
                <h3 className="text-5xl font-bold text-indigo-400 mb-8 leading-tight">Centro de Gravidade</h3>
                <p className="text-2xl text-slate-300 mb-10 leading-relaxed font-light">
                    A média indica a <strong>concentração dos dados</strong>. É calculada pela razão entre o somatório dos valores e a quantidade total de observações $(n)$.
                </p>
                <div className="bg-indigo-900/30 border-l-4 border-indigo-500 p-8 rounded-r-xl">
                    <p className="text-xl text-indigo-100 font-semibold mb-2">Aplicação Ideal:</p>
                    <p className="text-xl text-slate-300">
                        Deve ser usada quando a distribuição dos dados é <strong>simétrica</strong> (relativamente uniforme), como as idades dos discentes do CEFS.
                    </p>
                </div>
            </div>

            <div className="flex justify-center items-center w-full min-h-0">
                <Formula3D latex="\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n}" highlight className="scale-75 lg:scale-110" />
            </div>
        </div>
    </div>,

    // SLIDE 5: Média Prática/Gráfico
    <div className="h-full relative flex flex-col pt-4 md:pt-8 overflow-y-auto lg:overflow-hidden">
        <h2 className="slide-title mb-4">Média na Prática: Cuidado com os Extremos</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 flex-1 w-full max-w-[98%] mx-auto pb-4 min-h-0">
            <div className="lg:col-span-5 flex flex-col justify-center gap-4 lg:gap-6 min-h-0">

                <div className="glass-panel p-4 lg:p-6 rounded-2xl w-full border-l-8 border-l-indigo-500">
                    <h4 className="text-xl lg:text-2xl text-indigo-400 font-bold mb-2 lg:mb-3">Homicídios (Fonte Grande, 2024)</h4>
                    <p className="text-lg lg:text-xl text-slate-300 mb-2 lg:mb-3 font-light">
                        Série Mensal: 10, 10, 7, 12, 11, 8, 9, 8, 9, 6...
                    </p>
                    <div className="bg-red-900/30 border border-red-500/50 p-3 lg:p-4 rounded-xl mt-1">
                        <span className="text-red-400 font-bold block mb-1 uppercase text-xs lg:text-sm tracking-widest">Atenção em Dezembro:</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl lg:text-4xl font-mono font-bold text-white">25</span>
                            <span className="text-red-200 text-sm lg:text-lg">(Outlier)</span>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-4 lg:p-6 rounded-2xl w-full flex-shrink-0">
                    <div className="flex justify-center mb-2 lg:mb-4 max-w-full overflow-hidden">
                        <Formula3D latex="\bar{x} = \frac{10+10+7+...+25}{12}" className="scale-50 sm:scale-75 lg:scale-90" />
                    </div>
                    <div className="text-center border-t border-slate-600/50 pt-2 lg:pt-4 mt-2">
                        <span className="text-2xl lg:text-4xl text-indigo-300 font-bold font-math italic">Média = 10.33</span>
                    </div>
                </div>
            </div>

            <div className="lg:col-span-7 glass-panel rounded-3xl p-4 lg:p-6 relative flex items-center justify-center min-h-[300px] lg:min-h-0 h-full">
                <EChartPanel option={meanOption} height="100%" />
            </div>
        </div>
    </div>,

    // SLIDE 6: Mediana Teoria
    <div className="h-full relative flex flex-col">
        <h2 className="slide-title">2. A Mediana</h2>

        <div className="flex flex-col items-center justify-center flex-1 pt-4 text-center max-w-[85%] mx-auto w-full">
            <h3 className="text-5xl font-bold text-emerald-400 mb-8 leading-tight">O Fiel da Balança</h3>
            <p className="text-3xl text-slate-300 mb-12 leading-relaxed font-light">
                Em um conjunto <strong>ordenado</strong>, o ponto central que divide a amostra em duas metades com a mesma quantidade de elementos é a Mediana.
            </p>

            <div className="grid grid-cols-2 gap-8 w-full">
                <div className="glass-panel p-10 rounded-3xl border border-emerald-500/30 text-left">
                    <h4 className="text-2xl font-bold text-white mb-6 uppercase tracking-wider">Características</h4>
                    <ul className="space-y-4 text-xl text-slate-300 list-disc list-inside">
                        <li>Fornece a <strong>posição</strong> central.</li>
                        <li>Altamente resistente a <em>outliers</em>.</li>
                        <li>Recomendada quando a distribuição é assimétrica.</li>
                    </ul>
                </div>

                <div className="glass-panel p-10 rounded-3xl bg-emerald-900/20 text-center flex flex-col justify-center">
                    <h4 className="text-2xl font-bold text-emerald-300 mb-6 uppercase tracking-wider">Passo a Passo</h4>
                    <div className="text-2xl text-white font-medium space-y-4">
                        <p><span className="text-emerald-500 font-bold mr-2">1.</span>Ordenar o conjunto numérico.</p>
                        <p><span className="text-emerald-500 font-bold mr-2">2.</span>Verificar se <span className="font-math text-emerald-300">n</span> é Par ou Ímpar.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>,

    // SLIDE 7: Mediana Ímpar Animado
    <div className="h-full relative flex flex-col">
        <h2 className="slide-title">Calculando: n Ímpar (Idades CEFS)</h2>
        <div className="mt-8 flex-1 w-full bg-slate-900/40 rounded-3xl border border-white/10 p-4 shadow-inner overflow-hidden">
            <MedianAnimator mode="odd" initialData={[38, 42, 35, 33, 40, 45, 31, 41, 39, 36, 44, 32, 34]} />
        </div>
    </div>,

    // SLIDE 8: Mediana Ímpar Conclusão
    <div className="h-full relative flex flex-col">
        <h2 className="slide-title">Conclusão: Sequência Ímpar</h2>

        <div className="flex flex-col flex-1 w-full max-w-[85%] mx-auto justify-center">
            <div className="glass-panel p-12 rounded-3xl w-full relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>

                <h3 className="text-4xl font-bold text-emerald-400 mb-8 border-b border-white/10 pb-4 inline-block">N = 13 (Ímpar)</h3>

                <p className="text-2xl text-slate-300 leading-relaxed font-light mb-10">
                    Quando o número de elementos é ímpar, o centro é um valor único real da amostra. Após a ordenação, localizamos o elemento correspondente à <strong>posição central</strong>.
                </p>

                <div className="flex items-center gap-12 bg-slate-900/40 p-8 rounded-2xl border border-white/5">
                    <Formula3D latex="P = \frac{n+1}{2} = \frac{14}{2} = 7" className="scale-90" />
                    <div className="p-8 bg-emerald-900/20 border-l-8 border-emerald-500 rounded-r-xl">
                        <p className="text-3xl text-white">Logo, o <strong className="text-emerald-400">7º elemento</strong> é a nossa Mediana.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>,

    // SLIDE 9: Mediana Par Animado
    <div className="h-full relative flex flex-col">
        <h2 className="slide-title">Calculando: n Par (Homicídios Mensais)</h2>
        <div className="mt-8 flex-1 w-full bg-slate-900/40 rounded-3xl border border-white/10 p-4 shadow-inner overflow-hidden">
            <MedianAnimator mode="even" initialData={[10, 10, 7, 12, 11, 8, 9, 8, 9, 6, 9, 9]} />
        </div>
    </div>,

    // SLIDE 10: Mediana Par Conclusão
    <div className="h-full relative flex flex-col">
        <h2 className="slide-title">Conclusão: Sequência Par</h2>

        <div className="flex flex-col items-center flex-1 justify-center w-full max-w-[85%] mx-auto">
            <div className="glass-panel p-12 rounded-3xl w-full text-center relative overflow-hidden shadow-2xl">
                <h3 className="text-4xl font-bold text-emerald-400 mb-8 border-b border-white/10 pb-4 inline-block">N = 12 (Par)</h3>

                <p className="text-2xl text-slate-300 leading-relaxed font-light mb-12">
                    Como a série é par e não possui um número central exato, a mediana é a <strong>média aritmética simples</strong> dos dois valores centrais.
                </p>

                <div className="flex flex-col items-center gap-8 py-6">
                    <Formula3D latex="Md = \frac{x_{(n/2)} + x_{(n/2+1)}}{2}" className="scale-90" />
                    <div className="bg-emerald-500/10 p-8 rounded-2xl border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                        <span className="text-5xl text-white font-math font-bold">Md = \frac{9 + 9}{2} = 9</span>
                    </div>
                </div>

                <p className="text-2xl text-slate-400 mt-8 bg-slate-800/80 p-6 rounded-xl border border-emerald-900/30">
                    Resultado: A mediana de homicídios é <strong>9</strong> por mês. (Sem a distorção do outlier de Dezembro).
                </p>
            </div>
        </div>
    </div>,

    // SLIDE 11: Moda Teoria e Gráfico
    <div className="h-full relative flex flex-col pt-4 md:pt-8 overflow-y-auto lg:overflow-hidden">
        <h2 className="slide-title mb-4">3. A Moda</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 flex-1 w-full max-w-[98%] mx-auto pb-4 min-h-0">
            <div className="flex flex-col justify-center min-h-0">
                <h3 className="text-3xl lg:text-5xl font-bold text-amber-400 mb-4 lg:mb-8 leading-tight">Valor Mais Frequente</h3>
                <p className="text-xl lg:text-2xl text-slate-300 mb-6 lg:mb-10 leading-relaxed font-light">
                    Elemento que ocorre com <strong>maior frequência</strong>. Essencial para identificar "Modus Operandi".
                </p>

                <div className="grid grid-cols-2 gap-3 lg:gap-4">
                    <div className="bg-slate-800/80 p-3 lg:p-5 rounded-xl border-l-4 border-slate-500">
                        <h4 className="text-base lg:text-lg font-bold text-slate-300 uppercase mb-1">Amodal</h4>
                        <p className="text-sm lg:text-base text-slate-400 italic">Sem repetição</p>
                    </div>
                    <div className="bg-indigo-900/20 p-3 lg:p-5 rounded-xl border-l-4 border-indigo-400">
                        <h4 className="text-base lg:text-lg font-bold text-indigo-300 uppercase mb-1">Unimodal</h4>
                        <p className="text-sm lg:text-base text-slate-400">1 moda</p>
                    </div>
                    <div className="bg-amber-900/20 p-3 lg:p-5 rounded-xl border-l-4 border-amber-500">
                        <h4 className="text-base lg:text-lg font-bold text-amber-300 uppercase mb-1">Bimodal</h4>
                        <p className="text-sm lg:text-base text-slate-400">2 modas</p>
                    </div>
                    <div className="bg-purple-900/20 p-3 lg:p-5 rounded-xl border-l-4 border-purple-500">
                        <h4 className="text-base lg:text-lg font-bold text-purple-300 uppercase mb-1">Multimodal</h4>
                        <p className="text-sm lg:text-base text-slate-400">3+ modas</p>
                    </div>
                </div>
            </div>

            <div className="glass-panel rounded-3xl p-4 lg:p-6 relative flex items-center justify-center border border-amber-500/20 min-h-[300px] lg:min-h-0 h-full">
                <EChartPanel option={modeOption} height="100%" />
            </div>
        </div>
    </div>,

    <div className="h-full relative flex flex-col pt-4">
        <h2 className="slide-title">Síntese Comparativa</h2>

        <div className="flex flex-col justify-center h-full pt-16 w-full max-w-[95%] mx-auto">
            <div className="overflow-hidden rounded-3xl glass-panel border border-slate-600 shadow-2xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-800 text-white">
                            <th className="p-8 w-[20%] border-b border-slate-600 text-2xl font-bold">Medida</th>
                            <th className="p-8 w-[40%] border-b border-slate-600 text-xl font-bold">Resumo</th>
                            <th className="p-8 w-[40%] border-b border-slate-600 text-xl font-bold">Indicação de Uso Militar</th>
                        </tr>
                    </thead>
                    <tbody className="text-slate-300">
                        <tr className="border-b border-slate-700/50 hover:bg-white/5 transition-colors">
                            <td className="p-8 font-bold text-indigo-400 text-3xl">Média</td>
                            <td className="p-8 text-xl font-light">Representa o equilíbrio somatório da amostra toda. Sensível.</td>
                            <td className="p-8 text-xl font-light text-slate-400">Média de idade ou efetivo regular em seções que não sofrem variação intensa.</td>
                        </tr>
                        <tr className="border-b border-slate-700/50 hover:bg-white/5 transition-colors bg-emerald-900/10">
                            <td className="p-8 font-bold text-emerald-400 text-3xl">Mediana</td>
                            <td className="p-8 text-xl font-light">Fornece o centro posicional cravado. Resistente a <em>Outliers</em>.</td>
                            <td className="p-8 text-xl font-light text-emerald-100">Avaliação de Ocorrências Criminais sazonais, onde os picos distorcem a média real.</td>
                        </tr>
                        <tr className="hover:bg-white/5 transition-colors">
                            <td className="p-8 font-bold text-amber-400 text-3xl">Moda</td>
                            <td className="p-8 text-xl font-light">Aponta o valor/fato de repetição mais alta na amostra.</td>
                            <td className="p-8 text-xl font-light text-slate-400">Identificação de "Modus Operandi" mais comum, ou dias com pico de infrações.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>,

    <div className="h-full relative flex flex-col pt-4">
        <h2 className="slide-title">Prática: Aplicação Real</h2>

        <div className="flex flex-col h-full pt-16 w-full max-w-[85%] mx-auto">
            <div className="bg-slate-800/80 p-10 rounded-3xl border border-slate-600 mb-10 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 bg-sky-500/20 text-sky-400 font-bold rounded-bl-2xl">ESTUDO DE CASO</div>
                <p className="text-2xl text-white pt-6 mb-6 leading-relaxed font-light">
                    Em uma OPM da capital foram registradas as quantidades de furtos a veículos nos últimos 5 fins de semana:
                    <br /><span className="font-math text-4xl text-sky-300 font-bold mt-4 block">10, 15, 15, 20, 90</span></p>

                <ol className="list-decimal list-inside space-y-6 text-2xl text-slate-300 font-medium ml-4 mt-8">
                    <li>Identifique a <strong>Moda</strong>.</li>
                    <li>Calcule a <strong>Mediana</strong>.</li>
                    <li>Por que calcular a <strong>Média (30)</strong> induziria a um planejamento de policiamento incorreto para a maioria dos fins de semana normais?</li>
                </ol>
            </div>
        </div>
    </div>,

    // SLIDE 14: Encerramento
    <div className="h-full relative flex flex-col">
        <div className="flex flex-col items-center justify-center h-full text-center max-w-[80%] mx-auto">
            <div className="mb-10 text-emerald-400 p-8 rounded-full bg-emerald-500/10 border border-emerald-500/30">
                <svg className="w-32 h-32 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h2 className="text-7xl font-bold text-white mb-10">Conclusão do Módulo</h2>
            <p className="text-3xl text-slate-400 max-w-4xl leading-relaxed font-light mb-16">
                A compreensão da Média, Mediana e Moda permite ao Oficial tomar decisões embasadas, superando distorções para planejar de forma inteligente o emprego estatístico operacional.
            </p>
        </div>
    </div>
];
