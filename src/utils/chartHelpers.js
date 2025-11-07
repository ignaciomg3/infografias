export function wrapLabels(label, maxWidth) {
  if (label.length <= maxWidth) {
    return label;
  }
  const words = label.split(' ');
  let lines = [];
  let currentLine = '';
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let testLine = currentLine.length === 0 ? word : currentLine + ' ' + word;
    if (testLine.length > maxWidth && i > 0) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  lines.push(currentLine);
  return lines;
}

export function tooltipTitleCallback(tooltipItems) {
  const item = tooltipItems[0];
  let label = item.chart.data.labels[item.dataIndex];
  if (Array.isArray(label)) {
    return label.join(' ');
  } else {
    return label;
  }
}