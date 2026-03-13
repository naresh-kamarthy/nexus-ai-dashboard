import React from 'react';
import { Sparkles } from 'lucide-react';
import { Icon } from '../ui/Icon';

export const InsightsPanel = React.memo(({ insights, dataLength, featureCount }) => {
    const renderInsightText = (text) => {
        // Basic regex to find **text** and replace with <strong>
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    return (
        <aside className="space-y-6">
            <div className="glass rounded-2xl p-6 space-y-4 border-l-4 border-l-blue-500">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <Icon icon={Sparkles} className="text-blue-400" />
                    Strategic Insights
                </h3>
                <ul className="space-y-4">
                    {insights?.map((insight, i) => (
                        <li key={i} className="text-slate-300 text-sm leading-relaxed bullet">
                            {renderInsightText(insight)}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="glass rounded-2xl p-6 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700">
                <h4 className="font-bold text-slate-200 mb-2">Dataset Metadata</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div className="text-xs">
                        <span className="block text-slate-500 uppercase tracking-wider">Rows</span>
                        <span className="text-lg font-mono text-blue-400">{dataLength}</span>
                    </div>
                    <div className="text-xs">
                        <span className="block text-slate-500 uppercase tracking-wider">Features</span>
                        <span className="text-lg font-mono text-blue-400">{featureCount}</span>
                    </div>
                </div>
            </div>
        </aside>
    );
});

InsightsPanel.displayName = 'InsightsPanel';
