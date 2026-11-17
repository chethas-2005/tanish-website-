const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = require('docx');

// Read the markdown file
const markdown = fs.readFileSync('WEBSITE_DETAILED_REPORT.md', 'utf8');

// Split into lines
const lines = markdown.split('\n');

const children = [];
let inCodeBlock = false;
let codeBlockContent = [];

lines.forEach((line, index) => {
  // Handle code blocks
  if (line.startsWith('```')) {
    if (!inCodeBlock) {
      inCodeBlock = true;
      codeBlockContent = [];
    } else {
      // End of code block
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: codeBlockContent.join('\n'),
              font: 'Courier New',
              size: 20,
            }),
          ],
          spacing: { before: 200, after: 200 },
          shading: { fill: 'F5F5F5' },
        })
      );
      inCodeBlock = false;
      codeBlockContent = [];
    }
    return;
  }

  if (inCodeBlock) {
    codeBlockContent.push(line);
    return;
  }

  // Handle headings
  if (line.startsWith('# ')) {
    children.push(
      new Paragraph({
        text: line.replace('# ', ''),
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 400, after: 200 },
      })
    );
  } else if (line.startsWith('## ')) {
    children.push(
      new Paragraph({
        text: line.replace('## ', ''),
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 300, after: 150 },
      })
    );
  } else if (line.startsWith('### ')) {
    children.push(
      new Paragraph({
        text: line.replace('### ', ''),
        heading: HeadingLevel.HEADING_3,
        spacing: { before: 250, after: 100 },
      })
    );
  } else if (line.startsWith('#### ')) {
    children.push(
      new Paragraph({
        text: line.replace('#### ', ''),
        heading: HeadingLevel.HEADING_4,
        spacing: { before: 200, after: 100 },
      })
    );
  } else if (line.trim() === '') {
    // Empty line
    children.push(new Paragraph({ text: '' }));
  } else if (line.startsWith('- ') || line.startsWith('* ')) {
    // Bullet points
    children.push(
      new Paragraph({
        text: line.replace(/^[-*] /, ''),
        bullet: { level: 0 },
        spacing: { before: 50, after: 50 },
      })
    );
  } else if (line.match(/^\d+\. /)) {
    // Numbered list
    children.push(
      new Paragraph({
        text: line.replace(/^\d+\. /, ''),
        numbering: { reference: 'default-numbering', level: 0 },
        spacing: { before: 50, after: 50 },
      })
    );
  } else if (line.startsWith('**') && line.endsWith('**')) {
    // Bold text
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: line.replace(/\*\*/g, ''),
            bold: true,
          }),
        ],
        spacing: { before: 100, after: 100 },
      })
    );
  } else if (line.startsWith('---')) {
    // Horizontal rule - add spacing
    children.push(
      new Paragraph({
        text: '',
        spacing: { before: 300, after: 300 },
        border: {
          bottom: {
            color: 'CCCCCC',
            space: 1,
            value: 'single',
            size: 6,
          },
        },
      })
    );
  } else {
    // Regular paragraph
    // Handle inline bold **text**
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const textRuns = parts.map(part => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return new TextRun({
          text: part.replace(/\*\*/g, ''),
          bold: true,
        });
      } else if (part.startsWith('`') && part.endsWith('`')) {
        return new TextRun({
          text: part.replace(/`/g, ''),
          font: 'Courier New',
        });
      } else {
        return new TextRun({ text: part });
      }
    }).filter(run => run.text && run.text.trim() !== '');

    if (textRuns.length > 0) {
      children.push(
        new Paragraph({
          children: textRuns,
          spacing: { before: 50, after: 50 },
        })
      );
    }
  }
});

// Create document
const doc = new Document({
  sections: [
    {
      properties: {},
      children: children,
    },
  ],
  numbering: {
    config: [
      {
        reference: 'default-numbering',
        levels: [
          {
            level: 0,
            format: 'decimal',
            text: '%1.',
            alignment: AlignmentType.LEFT,
          },
        ],
      },
    ],
  },
});

// Generate and save
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync('WEBSITE_DETAILED_REPORT.docx', buffer);
  console.log('✅ Document created: WEBSITE_DETAILED_REPORT.docx');
});
