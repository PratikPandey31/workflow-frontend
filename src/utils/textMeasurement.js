export const measureTextWidth = (text, element) => {
  const measureEl = document.createElement('span');
  measureEl.style.visibility = 'hidden';
  measureEl.style.position = 'absolute';
  measureEl.style.whiteSpace = 'pre';
  measureEl.style.font = window.getComputedStyle(element).font;
  measureEl.style.fontSize = window.getComputedStyle(element).fontSize;
  measureEl.style.fontFamily = window.getComputedStyle(element).fontFamily;
  measureEl.textContent = text;
  document.body.appendChild(measureEl);
  const width = measureEl.offsetWidth;
  document.body.removeChild(measureEl);
  return width;
};

export const getLineHeight = (element) => {
  return parseFloat(window.getComputedStyle(element).lineHeight) || 24;
};

export const getTextPositionInfo = (text, cursorPos, element) => {
  const isTextarea = element.tagName === 'TEXTAREA';
  const textBefore = text.substring(0, cursorPos);
  
  let textWidth = 0;
  let lineOffset = 0;
  let currentLine = 0;
  
  if (isTextarea) {
    const lines = textBefore.split('\n');
    currentLine = lines.length - 1;
    const lineText = lines[currentLine] || '';
    textWidth = measureTextWidth(lineText, element);
    const lineHeight = getLineHeight(element);
    lineOffset = currentLine * lineHeight;
  } else {
    textWidth = measureTextWidth(textBefore, element);
  }
  
  return { textWidth, lineOffset, currentLine, isTextarea };
};


