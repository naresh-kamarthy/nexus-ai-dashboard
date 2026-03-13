import React from 'react';

export const SkeletonDashboard = () => {
    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            {/* Header Skeleton */}
            <div className="flex justify-between items-center">
                <div className="space-y-2">
                    <div className="h-8 w-64 skeleton"></div>
                    <div className="h-4 w-48 skeleton"></div>
                </div>
                <div className="h-10 w-32 skeleton rounded-lg"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart Card Skeleton */}
                <div className="lg:col-span-2 glass rounded-2xl p-6 h-[450px] flex flex-col space-y-4">
                    <div className="h-6 w-32 skeleton"></div>
                    <div className="flex-1 w-full skeleton rounded-xl"></div>
                </div>

                {/* Insights Section Skeleton */}
                <div className="space-y-6">
                    <div className="h-[210px] glass rounded-2xl p-6 space-y-4 flex flex-col">
                        <div className="h-6 w-32 skeleton"></div>
                        <div className="h-4 w-full skeleton"></div>
                        <div className="h-4 w-full skeleton"></div>
                        <div className="h-4 w-3/4 skeleton"></div>
                    </div>
                    <div className="h-[210px] glass rounded-2xl p-6 space-y-3 flex flex-col">
                        <div className="h-6 w-36 skeleton"></div>
                        <div className="h-4 w-full skeleton"></div>
                        <div className="h-4 w-full skeleton"></div>
                        <div className="h-4 w-full skeleton"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};
