export const selfHealing = {
    /**
     * Cross-references AI-suggested keys against actual dataset keys.
     * If a key doesn't exist, it attempts to find the closest match.
     */
    getSafeMapping(suggestedConfig, actualKeys) {
        const { xKey, yKey } = suggestedConfig;
        const safeConfig = { ...suggestedConfig };

        if (!actualKeys.includes(xKey)) {
            safeConfig.xKey = this.findClosestKey(xKey, actualKeys);
        }

        if (!actualKeys.includes(yKey)) {
            safeConfig.yKey = this.findClosestKey(yKey, actualKeys);
        }

        return safeConfig;
    },

    findClosestKey(suggested, actualKeys) {
        // Simple fuzzy match: check if suggested is a substring of actual or vice-versa
        // or standard case-insensitive comparison
        const target = suggested.toLowerCase();

        const exactMatch = actualKeys.find(k => k.toLowerCase() === target);
        if (exactMatch) return exactMatch;

        const partialMatch = actualKeys.find(k =>
            k.toLowerCase().includes(target) || target.includes(k.toLowerCase())
        );

        if (partialMatch) return partialMatch;

        // Fallback: return the first numerical key for Y, or first string for X
        // (This is a simplified fallback for the principle)
        return actualKeys[0];
    }
};
