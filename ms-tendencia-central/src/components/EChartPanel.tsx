import React from 'react';
import ReactECharts from 'echarts-for-react';

interface EChartPanelProps {
    option: any;
    height?: string;
}

const EChartPanel: React.FC<EChartPanelProps> = ({ option, height = '400px' }) => {
    return (
        <div className="w-full h-full relative" style={{ minHeight: height }}>
            <ReactECharts
                option={option}
                style={{ height: '100%', width: '100%' }}
                opts={{ renderer: 'svg' }}
            />
        </div>
    );
};

export default EChartPanel;
