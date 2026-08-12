const docx = require('docx');
const { Document, Packer, Paragraph, TextRun, AlignmentType } = docx;

/**
 * Converts generated legal petition text into an official Microsoft Word (.docx) Buffer.
 * Applies Times New Roman 12pt, 1.5 line spacing & proper alignments.
 */
async function generateDocxBuffer(petitionText) {
  const lines = petitionText.split('\n');

  const paragraphs = lines.map(line => {
    const trimmed = line.trim();
    const isHeader = trimmed.toUpperCase().includes('MAHKEMESİNE') || 
                     trimmed.toUpperCase().includes('HAKİMLİĞİNE') ||
                     trimmed.toUpperCase().includes('BAŞSAVCILIĞI\'NA');

    const isSectionHeader = trimmed.startsWith('DAVACI:') || 
                            trimmed.startsWith('DAVALI:') || 
                            trimmed.startsWith('VEKİLİ:') || 
                            trimmed.startsWith('KONU:') || 
                            trimmed.startsWith('AÇIKLAMALAR') || 
                            trimmed.startsWith('HUKUKİ NEDENLER') || 
                            trimmed.startsWith('HUKUKİ DELİLLER') || 
                            trimmed.startsWith('SONUÇ VE İSTEM');

    return new Paragraph({
      alignment: isHeader ? AlignmentType.CENTER : AlignmentType.LEFT,
      spacing: {
        line: 360, // 1.5 Line Spacing
        after: 120  // Small spacing after paragraph
      },
      children: [
        new TextRun({
          text: line,
          bold: isHeader || isSectionHeader,
          size: 24, // 12pt (docx uses half-points: 24 = 12pt)
          font: 'Times New Roman'
        })
      ]
    });
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,    // 1 inch (2.54 cm)
              bottom: 1440,
              left: 1440,
              right: 1440
            }
          }
        },
        children: paragraphs
      }
    ]
  });

  return await Packer.toBuffer(doc);
}

module.exports = { generateDocxBuffer };
