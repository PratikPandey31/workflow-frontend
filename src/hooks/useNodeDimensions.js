import { useCallback, useEffect, useRef } from 'react';
import { useReactFlow } from 'reactflow';

const DIMENSION_CONFIG = {
  minWidth: 300,
  maxWidth: 750,
  baseHeight: 180,
  lineHeight: 36,
  horizontalPadding: 36,
  textareaVerticalPadding: 30,
  charWidth: 11.25,
  minTextareaHeight: 108
};

export const useNodeDimensions = (nodeId, isTextNode, config, textContent) => {
  const { setNodes } = useReactFlow();
  const prevTextRef = useRef(textContent || '');
  const prevDimensionsRef = useRef({
    width: config?.width || 200,
    height: config?.height || 80
  });

  const calculateDimensions = useCallback((text) => {
    if (!isTextNode) {
      return { width: config?.width || 200, height: config?.height || 80 };
    }

    const {
      minWidth, maxWidth, baseHeight, lineHeight,
      horizontalPadding, textareaVerticalPadding, charWidth, minTextareaHeight
    } = DIMENSION_CONFIG;
    
    const lines = text ? text.split('\n') : [''];
    const longestLine = lines.reduce((max, line) => {
      const lineWidth = line.length * charWidth;
      return Math.max(max, lineWidth);
    }, 0);
    
    const calculatedWidth = Math.max(minWidth, Math.min(maxWidth, longestLine + horizontalPadding + 40));
    const numLines = Math.max(1, lines.length);
    const availableWidth = calculatedWidth - horizontalPadding - 40;
    
    let totalWrappedLines = 0;
    lines.forEach(line => {
      if (line.length === 0) {
        totalWrappedLines += 1;
      } else {
        const lineWidth = line.length * charWidth;
        const wrappedLines = Math.max(1, Math.ceil(lineWidth / availableWidth));
        totalWrappedLines += wrappedLines;
      }
    });
    
    const effectiveLines = Math.max(numLines, totalWrappedLines);
    const textareaHeight = Math.max(minTextareaHeight, (effectiveLines * lineHeight) + textareaVerticalPadding);
    const calculatedHeight = baseHeight + textareaHeight - 60;
    
    return {
      width: Math.round(calculatedWidth),
      height: Math.round(calculatedHeight)
    };
  }, [isTextNode, config]);

  useEffect(() => {
    if (!isTextNode) return;
    
    const text = textContent || '';
    if (prevTextRef.current === text) return;
    prevTextRef.current = text;
    
    const newDimensions = calculateDimensions(text);
    
    if (
      prevDimensionsRef.current.width === newDimensions.width &&
      prevDimensionsRef.current.height === newDimensions.height
    ) {
      return;
    }
    
    prevDimensionsRef.current = newDimensions;
    
    setNodes((nds) => {
      const node = nds.find(n => n.id === nodeId);
      if (!node) return nds;
      
      if (node.width === newDimensions.width && node.height === newDimensions.height) {
        return nds;
      }
      
      return nds.map((n) => {
        if (n.id === nodeId) {
          return { ...n, width: newDimensions.width, height: newDimensions.height };
        }
        return n;
      });
    });
  }, [isTextNode, textContent, calculateDimensions, nodeId, setNodes]);

  return { calculateDimensions };
};


