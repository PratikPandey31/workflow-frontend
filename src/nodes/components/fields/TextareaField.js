import React, { useEffect, useRef } from 'react';
import { VariableBadgeOverlay } from './VariableBadgeOverlay';

const parseVariables = (text) => {
  if (!text) return [];
  const variableRegex = /\{\{([^}]+)\}\}/g;
  const variables = [];
  let match;
  while ((match = variableRegex.exec(text)) !== null) {
    variables.push({
      fullMatch: match[0],
      content: match[1],
      index: match.index
    });
  }
  return variables;
};

export const TextareaField = ({
  field,
  value,
  onChange,
  onVariableDetect,
  onKeyDown,
  fieldRef
}) => {
  const variables = parseVariables(value);
  const textareaRef = useRef(null);
  const previousHeightRef = useRef(null);
  
  // Combine refs
  const combinedRef = (node) => {
    textareaRef.current = node;
    if (fieldRef) {
      if (typeof fieldRef === 'function') {
        fieldRef(node);
      } else {
        fieldRef.current = node;
      }
    }
  };

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Store initial height
    if (previousHeightRef.current === null) {
      previousHeightRef.current = textarea.offsetHeight;
    }

    let isUserResizing = false;
    let resizeTimeout = null;

    // Detect when user starts dragging the resize handle
    const handleMouseDown = (e) => {
      // Check if mouse is near the resize handle (bottom-right corner)
      const rect = textarea.getBoundingClientRect();
      const handleArea = {
        x: rect.right - 30,
        y: rect.bottom - 30,
        width: 30,
        height: 30
      };
      
      if (e.clientX >= handleArea.x && e.clientY >= handleArea.y) {
        isUserResizing = true;
        e.stopPropagation(); // Prevent event from reaching node
      }
    };

    const handleMouseUp = (e) => {
      if (isUserResizing) {
        e.stopPropagation(); // Prevent event from reaching node
        // Small delay to ensure resize is complete
        resizeTimeout = setTimeout(() => {
          isUserResizing = false;
        }, 100);
      }
    };

    const handleMouseMove = (e) => {
      if (isUserResizing) {
        e.stopPropagation(); // Prevent event from reaching node during resize
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const currentHeight = entry.target.offsetHeight;
        const previousHeight = previousHeightRef.current;
        
        // Only trigger if user is actively resizing (not content change)
        if (isUserResizing && Math.abs(currentHeight - previousHeight) > 2) {
          previousHeightRef.current = currentHeight;
          // Mark node as manually resized and update height
          const nodeElement = textarea.closest('.react-flow__node');
          if (nodeElement) {
            const nodeId = nodeElement.getAttribute('data-id');
            if (nodeId) {
              // Dispatch event to update node height while preserving position
              window.dispatchEvent(new CustomEvent('textarea-manual-resize', {
                detail: { nodeId, height: currentHeight }
              }));
            }
          }
        } else if (!isUserResizing) {
          // Update previous height for content-based changes
          previousHeightRef.current = currentHeight;
        }
      }
    });

    textarea.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousemove', handleMouseMove);
    resizeObserver.observe(textarea);

    return () => {
      textarea.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (resizeTimeout) clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <div className="relative mb-6">
      <label className="block mb-3 text-sm font-semibold text-gray-700">
        {field.label}:
      </label>
      <div className="relative">
        {variables.length > 0 && (
          <VariableBadgeOverlay
            value={value}
            onChange={onChange}
          />
        )}
        
        <textarea
          ref={combinedRef}
          value={value}
          onChange={(e) => {
            const newValue = e.target.value;
            const cursorPos = e.target.selectionStart || newValue.length;
            onChange(newValue);
            onVariableDetect?.(e.target, newValue, cursorPos);
          }}
          onKeyDown={onKeyDown}
          onMouseDown={(e) => {
            // Stop propagation when clicking on textarea to prevent node drag
            // This is especially important when clicking the resize handle
            e.stopPropagation();
          }}
          placeholder={field.placeholder}
          rows={field.rows || 4}
          className="w-full px-4 py-3 text-base bg-gray-50 border border-gray-200 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-vs-purple-500/20 focus:border-vs-purple-400 transition-all font-sans placeholder:text-gray-400 leading-relaxed"
          style={{ 
            color: variables.length > 0 ? 'transparent' : 'inherit', 
            caretColor: '#8b5cf6',
            minHeight: '108px'
          }}
        />
      </div>
    </div>
  );
};

