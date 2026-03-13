import { LayoutDashboard, FileUp, TrendingUp, Download } from 'lucide-react';
import { ChartRenderer } from './ChartRenderer';
import { InsightsPanel } from './InsightsPanel';
import { Icon, cn } from '../ui/Icon';
import { exportChartAsPNG, exportChartAsPDF } from '../../utils/chartExport';
import { useRef, useState, useCallback } from 'react';

export const DashboardLayout = ({ data, config, onUpload, onUpdateConfig }) => {
    const chartRef = useRef(null);
    const [exportMenuOpen, setExportMenuOpen] = useState(false);
    const [isExporting, setIsExporting] = useState(false);

    const handleFileChange = useCallback((e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const json = JSON.parse(event.target.result);
                    onUpload(json);
                } catch (err) {
                    alert("Invalid JSON file");
                }
            };
            reader.readAsText(file);
        }
    }, [onUpload]);

    const handleExportPNG = useCallback(async () => {
        if (chartRef.current) {
            try {
                setIsExporting(true);
                // Wait for DOM to update
                await new Promise(resolve => setTimeout(resolve, 100));
                await exportChartAsPNG(chartRef.current, `${config.xKey}-vs-${config.yKey}`);
                setExportMenuOpen(false);
            } catch (error) {
                alert('Failed to export chart as PNG');
            } finally {
                setIsExporting(false);
            }
        }
    }, [config]);

    const handleExportPDF = useCallback(async () => {
        if (chartRef.current) {
            try {
                setIsExporting(true);
                // Wait for DOM to update
                await new Promise(resolve => setTimeout(resolve, 100));
                await exportChartAsPDF(chartRef.current, `${config.xKey}-vs-${config.yKey}`);
                setExportMenuOpen(false);
            } catch (error) {
                alert('Failed to export chart as PDF');
            } finally {
                setIsExporting(false);
            }
        }
    }, [config]);

    const chartTypes = ["Line", "Bar", "Area"];

    return (
        <div className="min-h-screen p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        Nexus AI Insights
                    </h1>
                    <p className="text-slate-400 mt-1 max-w-xl">
                        {config?.summary || "Automated data storytelling and analytics."}
                    </p>
                </div>

                <label className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl cursor-pointer transition-all active:scale-95 shadow-lg shadow-blue-500/20">
                    <Icon icon={FileUp} />
                    <span className="font-semibold">Upload Data</span>
                    <input type="file" accept=".json" onChange={handleFileChange} className="hidden" />
                </label>
            </header>

            {config ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Chart Section */}
                    <section className="lg:col-span-2 space-y-4">
                        {/* Controls Row - Outside Export Area */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-2">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Icon icon={TrendingUp} className="text-blue-400" />
                                <span className="capitalize">{config.xKey}</span> vs <span className="capitalize">{config.yKey}</span>
                            </h2>

                            <div className="flex items-center gap-2">
                                {/* Manual Chart Toggle */}
                                <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700">
                                    {chartTypes.map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => onUpdateConfig?.({ chartType: type })}
                                            className={cn(
                                                "px-4 py-1.5 rounded-lg text-xs font-semibold transition-all",
                                                config.chartType === type
                                                    ? "bg-blue-600 text-white shadow-lg"
                                                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                                            )}
                                        >
                                            {type}
                                        </button>
                                    ))}
                                </div>

                                {/* Export Dropdown */}
                                <div className="relative">
                                    <button
                                        onClick={() => setExportMenuOpen(!exportMenuOpen)}
                                        className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-4 py-1.5 rounded-xl transition-all"
                                    >
                                        <Icon icon={Download} size={16} />
                                        <span className="text-xs font-semibold">Export</span>
                                    </button>

                                    {exportMenuOpen && (
                                        <div className="absolute right-0 mt-2 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-10">
                                            <button
                                                onClick={handleExportPNG}
                                                className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                                            >
                                                Export as PNG
                                            </button>
                                            <button
                                                onClick={handleExportPDF}
                                                className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                                            >
                                                Export as PDF
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Chart Container - This is what gets exported */}
                        <div ref={chartRef} className="glass rounded-2xl p-8 space-y-6">
                            {/* Heading - Only visible during export */}
                            <h3 className={cn(
                                "text-2xl font-bold text-center",
                                !isExporting && "hidden"
                            )}>
                                Nexus AI - <span className="capitalize">{config.xKey}</span> vs <span className="capitalize">{config.yKey}</span>
                            </h3>

                            <ChartRenderer
                                type={config.chartType}
                                data={data}
                                xKey={config.xKey}
                                yKey={config.yKey}
                                colors={config.theme}
                            />
                        </div>
                    </section>

                    {/* Insights Section */}
                    <InsightsPanel
                        insights={config.insights}
                        dataLength={data?.length}
                        featureCount={Object.keys(data?.[0] || {}).length}
                    />
                </div>
            ) : (
                <div className="h-[500px] border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-500 space-y-4">
                    <Icon icon={LayoutDashboard} size={48} className="text-slate-700" />
                    <p>No data uploaded yet. Upload a JSON file to see AI magic.</p>
                </div>
            )}
        </div>
    );
};
