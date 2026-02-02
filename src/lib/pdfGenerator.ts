import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CalculatorInputs, CalculatorResults } from './types';

// Define the shape of the autotable for TS
interface AutoTableJsPDF extends jsPDF {
    lastAutoTable: { finalY: number };
}

export const generatePDF = (inputs: CalculatorInputs, results: CalculatorResults) => {
    const doc = new jsPDF() as unknown as AutoTableJsPDF;
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 14;
    let currentY = 20;

    // --- Header ---
    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text("Roofing Material Estimate", margin, currentY);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    const dateStr = new Date().toLocaleDateString();
    doc.text(`Generated on: ${dateStr}`, pageWidth - margin, currentY, { align: 'right' });
    currentY += 15;

    // --- Project Dimensions Summary ---
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Project Dimensions", margin, currentY);
    currentY += 8;

    const dimData = [
        ['Roof Size', `${inputs.length} x ${inputs.width} ${inputs.unitSystem === 'metric' ? 'm' : 'ft'}`],
        ['Total Roof Area', `${results.roofArea} ${inputs.unitSystem === 'metric' ? 'm²' : 'sq ft'}`],
        ['Pitch', inputs.pitch],
        ['Waste Factor', `${inputs.wasteFactor}%`],
    ];

    autoTable(doc, {
        startY: currentY,
        head: [['Metric', 'Value']],
        body: dimData,
        theme: 'striped',
        headStyles: { fillColor: [66, 66, 66] },
        margin: { left: margin, right: margin },
    });

    currentY = doc.lastAutoTable.finalY + 15;

    // --- Material Breakdown ---
    doc.setFontSize(14);
    doc.text("Material Breakdown", margin, currentY);
    currentY += 8;

    const breakdown = results.breakdown;
    const materialData = [
        ['Shingles', `${breakdown.shingleBundles} Bundles (${breakdown.shingleSquares} sqs)`],
        ['Starter Shingles', `${breakdown.starterBundles} Bundles`],
        ['Hip & Ridge Caps', `${breakdown.hipRidgeBundles} Bundles`],
        ['Underlayment', `${breakdown.underlaymentRolls} Rolls`],
        ['Ice & Water Shield', `${breakdown.iceWaterRolls} Rolls (Auto-calc)`],
        ['Ridge Vents', `${breakdown.ridgeVents} Pieces (4ft)`],
        ['Coil Nails', `${breakdown.coilNails} Boxes`],
        ['Plastic Cap Nails', `${breakdown.plasticCapNails} Boxes`],
    ];

    autoTable(doc, {
        startY: currentY,
        head: [['Item', 'Quantity']],
        body: materialData,
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185] }, // Blue header
        margin: { left: margin, right: margin },
    });

    currentY = doc.lastAutoTable.finalY + 15;

    // --- Financial Summary ---
    // Background box for total
    doc.setFillColor(240, 248, 255); // Light AliceBlue
    doc.rect(margin, currentY, pageWidth - (margin * 2), 35, 'F');

    currentY += 10;
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("Total Estimate", margin + 5, currentY);

    currentY += 10;
    doc.setFontSize(12);
    doc.text(`Total Material Units: ${results.bundles} Bundles eq.`, margin + 5, currentY);

    doc.setFontSize(18);
    doc.setTextColor(0, 100, 0); // Dark Green
    doc.text(`Estimated Cost: $${results.estimatedCost.toLocaleString()}`, pageWidth - margin - 5, currentY, { align: 'right' });

    // --- Footer ---
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('Professional Roofing Estimator - Generated Report', pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
    }

    // Save
    doc.save(`Roofing_Estimate_${new Date().toISOString().split('T')[0]}.pdf`);
};
