import { useState, useEffect, useRef, useCallback } from 'react';
import { getTextPositionInfo, getLineHeight } from '../utils/textMeasurement';

export const useVariableBuilder = (fieldRefs, fieldValues) => {
  const [state, setState] = useState({
    isOpen: false,
    position: { x: 0, y: 0 },
    activeField: null,
    cursorPosition: 0
  });
  
  const isOpenRef = useRef(false);
  const activeFieldRef = useRef(null);
  
  useEffect(() => {
    isOpenRef.current = state.isOpen;
    activeFieldRef.current = state.activeField;
  }, [state.isOpen, state.activeField]);

  const open = useCallback((fieldName, cursorPos, element) => {
    const rect = element.getBoundingClientRect();
    const { textWidth, isTextarea, currentLine } = getTextPositionInfo(
      element.value || '',
      cursorPos,
      element
    );
    
    const paddingLeft = 12;
    const paddingTop = 10;
    const lineHeight = isTextarea ? getLineHeight(element) : 20;
    
    setState({
      isOpen: true,
      position: {
        x: rect.left + paddingLeft + textWidth,
        y: rect.top + paddingTop + (isTextarea ? (currentLine * lineHeight) + lineHeight : 20)
      },
      activeField: fieldName,
      cursorPosition: cursorPos
    });
  }, []);

  const close = useCallback(() => {
    setState(prev => ({ ...prev, isOpen: false }));
  }, []);

  const checkAndClose = useCallback((newValue, storedCursorPos) => {
    const checkStart = Math.max(0, storedCursorPos - 3);
    const checkEnd = Math.min(newValue.length, storedCursorPos + 3);
    const textAroundStoredPos = newValue.substring(checkStart, checkEnd);
    
    if (!textAroundStoredPos.includes('{{')) {
      close();
      return true;
    }
    return false;
  }, [close]);

  const detectDoubleBrace = useCallback((value, cursorPos) => {
    return cursorPos >= 2 && value[cursorPos - 1] === '{' && value[cursorPos - 2] === '{';
  }, []);

  useEffect(() => {
    if (!state.isOpen || !state.activeField) return;
    
    let animationFrameId;
    let isActive = true;
    
    const updatePosition = () => {
      if (!isActive || !isOpenRef.current) {
        isActive = false;
        return;
      }
      
      const fieldElement = fieldRefs.current[activeFieldRef.current];
      if (fieldElement) {
        const rect = fieldElement.getBoundingClientRect();
        const currentValue = fieldValues[state.activeField] || '';
        const { textWidth, lineOffset, isTextarea } = getTextPositionInfo(
          currentValue,
          state.cursorPosition,
          fieldElement
        );
        
        const paddingLeft = 12;
        const paddingTop = 10;
        const lineHeight = isTextarea ? getLineHeight(fieldElement) : 20;
        
        setState(prev => {
          if (!prev.isOpen) {
            isActive = false;
            return prev;
          }
          return {
            ...prev,
            position: {
              x: rect.left + paddingLeft + textWidth,
              y: rect.top + paddingTop + lineOffset + lineHeight
            }
          };
        });
      }
      
      if (isActive && isOpenRef.current) {
        animationFrameId = requestAnimationFrame(updatePosition);
      }
    };
    
    animationFrameId = requestAnimationFrame(updatePosition);
    
    return () => {
      isActive = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [state.isOpen, state.activeField, state.cursorPosition, fieldValues, fieldRefs]);

  return {
    state,
    open,
    close,
    checkAndClose,
    detectDoubleBrace
  };
};

