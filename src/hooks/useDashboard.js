import { useState, useCallback } from "react";
import { aiService } from "../api/aiService";
import { dataProcessor } from "../utils/dataProcessor";
import { selfHealing } from "../utils/selfHealing";

export const DASHBOARD_STATES = {
    IDLE: "IDLE",
    PARSING_DATA: "PARSING_DATA",
    AI_ANALYZING: "AI_ANALYZING",
    VALIDATING_SCHEMA: "VALIDATING_SCHEMA",
    READY: "READY",
    ERROR: "ERROR",
};

export const useDashboard = () => {
    const [status, setStatus] = useState(DASHBOARD_STATES.IDLE);
    const [data, setData] = useState(null);
    const [config, setConfig] = useState(null);
    const [error, setError] = useState(null);

    const processFile = useCallback(async (jsonData) => {
        try {
            setError(null);
            setStatus(DASHBOARD_STATES.PARSING_DATA);

            // 1. Parse and extract Schema DNA
            const schemaDna = dataProcessor.extractSchemaDNA(jsonData);
            setData(jsonData);

            // 2. AI Analysis
            setStatus(DASHBOARD_STATES.AI_ANALYZING);
            const aiConfig = await aiService.analyzeDataset(schemaDna);

            // 3. Self-Healing Layer
            setStatus(DASHBOARD_STATES.VALIDATING_SCHEMA);
            const hostKeys = schemaDna.keys;
            const safeConfig = selfHealing.getSafeMapping(aiConfig, hostKeys);

            // 4. Ready
            setConfig(safeConfig);
            setStatus(DASHBOARD_STATES.READY);
        } catch (err) {
            console.error("Dashboard Lifecycle Error:", err);
            setError(err.message || "An unexpected error occurred.");
            setStatus(DASHBOARD_STATES.ERROR);
        }
    }, []);

    const updateConfig = useCallback((newConfig) => {
        setConfig(prev => ({ ...prev, ...newConfig }));
    }, []);

    const reset = useCallback(() => {
        setStatus(DASHBOARD_STATES.IDLE);
        setData(null);
        setConfig(null);
        setError(null);
    }, []);

    return {
        status,
        data,
        config,
        error,
        processFile,
        updateConfig,
        reset,
        isIdle: status === DASHBOARD_STATES.IDLE,
        isLoading: [
            DASHBOARD_STATES.PARSING_DATA,
            DASHBOARD_STATES.AI_ANALYZING,
            DASHBOARD_STATES.VALIDATING_SCHEMA
        ].includes(status),
        isReady: status === DASHBOARD_STATES.READY,
        isError: status === DASHBOARD_STATES.ERROR,
    };
};
