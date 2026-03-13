import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Export chart as PNG
 */
export const exportChartAsPNG = async (chartElement, filename = 'chart') => {
    try {
        const canvas = await html2canvas(chartElement, {
            backgroundColor: '#0f172a',
            scale: 2,
            logging: false,
        });

        const link = document.createElement('a');
        link.download = `${filename}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    } catch (error) {
        console.error('Error exporting chart as PNG:', error);
        throw new Error('Failed to export chart as PNG');
    }
};

/**
 * Export chart as PDF
 */
export const exportChartAsPDF = async (chartElement, filename = 'chart') => {
    try {
        const canvas = await html2canvas(chartElement, {
            backgroundColor: '#0f172a',
            scale: 2,
            logging: false,
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height],
        });

        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${filename}.pdf`);
    } catch (error) {
        console.error('Error exporting chart as PDF:', error);
        throw new Error('Failed to export chart as PDF');
    }
};
