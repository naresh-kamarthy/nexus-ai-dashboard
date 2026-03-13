import React from 'react';
import { useDashboard } from './hooks/useDashboard';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { SkeletonDashboard } from './components/dashboard/SkeletonDashboard';

function App() {
    const {
        status,
        data,
        config,
        isLoading,
        isError,
        error,
        processFile,
        updateConfig
    } = useDashboard();

    if (isLoading) {
        return <SkeletonDashboard />;
    }

    if (isError) {
        return (
            <div className="min-h-screen flex items-center justify-center p-8 text-center">
                <div className="glass p-12 rounded-3xl space-y-4 max-w-md">
                    <div className="text-red-400 text-5xl font-bold">!</div>
                    <h2 className="text-2xl font-bold text-slate-100">Analysis Failed</h2>
                    <p className="text-slate-400">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-6 bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl transition-all"
                    >
                        Retry Upload
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
            <DashboardLayout
                data={data}
                config={config}
                onUpload={processFile}
                onUpdateConfig={updateConfig}
            />

            {/* Dynamic Background Noise/Glow */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
            </div>
        </div>
    );
}

export default App;
