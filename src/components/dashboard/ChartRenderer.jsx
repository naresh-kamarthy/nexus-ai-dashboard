import React, { useMemo } from 'react';
import {
    LineChart, Line, BarChart, Bar, AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

export const ChartRenderer = React.memo(({ type, data, xKey, yKey, colors }) => {
    if (!data || !xKey || !yKey) return null;

    const formatYAxis = (value) => {
        if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
        if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
        return `$${value}`;
    };

    // Memoize expensive calculations
    const chartConfig = useMemo(() => {
        const dataLength = data.length;

        // Calculate intelligent tick interval based on data length
        const calculateTickInterval = (length) => {
            if (length <= 12) return 0;
            if (length <= 30) return 2;
            if (length <= 60) return 4;
            if (length <= 100) return 9;
            return Math.floor(length / 10);
        };

        // Determine label angle based on data length
        const getLabelAngle = (length) => {
            if (length > 50) return -45;
            if (length > 20) return -30;
            return 0;
        };

        const tickInterval = calculateTickInterval(dataLength);
        const labelAngle = getLabelAngle(dataLength);
        const barSize = Math.max(10, Math.min(40, 800 / dataLength));

        return {
            dataLength,
            tickInterval,
            labelAngle,
            barSize,
            margin: { top: 10, right: 30, left: 10, bottom: labelAngle !== 0 ? 30 : 0 }
        };
    }, [data.length]);

    const xAxisProps = useMemo(() => ({
        dataKey: xKey,
        stroke: "#94a3b8",
        fontSize: 11,
        tickLine: false,
        axisLine: false,
        dy: 10,
        interval: chartConfig.tickInterval,
        angle: chartConfig.labelAngle,
        textAnchor: chartConfig.labelAngle !== 0 ? 'end' : 'middle',
        height: chartConfig.labelAngle !== 0 ? 60 : 30
    }), [xKey, chartConfig.tickInterval, chartConfig.labelAngle]);

    const color = colors?.[0] || "#3b82f6";

    const renderChart = () => {
        const commonProps = {
            data,
            margin: chartConfig.margin
        };

        switch (type) {
            case "Bar":
                return (
                    <BarChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis {...xAxisProps} />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={11}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={formatYAxis}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '12px' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Bar dataKey={yKey} fill={color} radius={[4, 4, 0, 0]} barSize={chartConfig.barSize} />
                    </BarChart>
                );
            case "Area":
                return (
                    <AreaChart {...commonProps}>
                        <defs>
                            <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis {...xAxisProps} />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={11}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={formatYAxis}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '12px' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Area
                            type="monotone"
                            dataKey={yKey}
                            stroke={color}
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorArea)"
                        />
                    </AreaChart>
                );
            case "Line":
            default:
                return (
                    <LineChart {...commonProps}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis {...xAxisProps} />
                        <YAxis
                            stroke="#94a3b8"
                            fontSize={11}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={formatYAxis}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '12px' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Line
                            type="monotone"
                            dataKey={yKey}
                            stroke={color}
                            strokeWidth={3}
                            dot={{ r: 4, fill: color }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                );
        }
    };

    return (
        <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
                {renderChart()}
            </ResponsiveContainer>
        </div>
    );
});

ChartRenderer.displayName = 'ChartRenderer';
