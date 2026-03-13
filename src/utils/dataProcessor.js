export const dataProcessor = {
    extractSchemaDNA(data) {
        if (!Array.isArray(data) || data.length === 0) {
            throw new Error("Invalid data format: Expected a non-empty array of objects.");
        }

        const firstRow = data[0];
        const middleIndex = Math.floor(data.length / 2);
        const middleRow = data[middleIndex];
        const lastRow = data[data.length - 1];

        const metadata = {
            totalRows: data.length,
            keys: Object.keys(firstRow),
            sampleRows: [firstRow, middleRow, lastRow],
            dataTypes: this.inferTypes(firstRow)
        };

        return metadata;
    },

    inferTypes(row) {
        const types = {};
        for (const key in row) {
            const value = row[key];
            if (typeof value === "number") types[key] = "number";
            else if (typeof value === "string" && !isNaN(Date.parse(value))) types[key] = "date";
            else if (typeof value === "string") types[key] = "string";
            else if (typeof value === "boolean") types[key] = "boolean";
            else types[key] = "object";
        }
        return types;
    }
};
