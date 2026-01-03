import { useCallback, useEffect, useRef, useState } from 'react';
import { Handle, NodeResizer, Position, useReactFlow } from 'reactflow';
import { VariableBuilder } from '../components/VariableBuilder';
import { useFieldSync, useNodeDimensions, useVariableBuilder } from '../hooks';
import { useStore } from '../store';
import {
  CheckboxField,
  NodeHeader,
  NumberField,
  SelectField,
  TextField,
  TextareaField
} from './components';

const HANDLE_STYLE = {
  width: '15px',
  height: '15px',
  background: '#8b5cf6',
  border: '3px solid white',
  borderRadius: '50%',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.15s ease',
  cursor: 'crosshair',
};

export const BaseNode = ({ id, data, config, selected }) => {
  const { onNodesChange, nodes } = useStore();
  const { getZoom } = useReactFlow();
  
  const isTextNode = id.startsWith('text-');
  const currentNode = nodes.find(n => n.id === id);
  const currentWidth = currentNode?.width || config.width || 300;
  const currentHeight = currentNode?.height || config.height || 120;
  
  // Use fixed height only if:
  // 1. Node has been manually resized (has manuallyResized flag)
  // 2. It's a text node (which auto-resizes and needs to match resizer border)
  // Otherwise use minHeight to allow natural content growth for other node types
  const shouldUseFixedHeight = data?.manuallyResized || isTextNode;
  const heightStyle = shouldUseFixedHeight 
    ? { height: `${currentHeight}px` } 
    : { minHeight: `${currentHeight}px` };
  
  const {
    title = 'Node',
    icon: Icon,
    description = '',
    inputHandles = [],
    outputHandles = [],
    fields = [],
  } = config;

  const [currentZoom, setCurrentZoom] = useState(1);
  const fieldRefs = useRef({});
  const nodeContainerRef = useRef(null);

  const { fieldValues, handleFieldChange } = useFieldSync(id, data, fields);
  const variableBuilder = useVariableBuilder(fieldRefs, fieldValues);
  useNodeDimensions(id, isTextNode, config, fieldValues.text);

  useEffect(() => {
    const updateZoom = () => setCurrentZoom(getZoom());
    updateZoom();
    const intervalId = setInterval(updateZoom, 100);
    return () => clearInterval(intervalId);
  }, [getZoom]);

  // Listen for manual textarea resize events
  useEffect(() => {
    const handleTextareaResize = (event) => {
      if (event.detail.nodeId === id && currentNode) {
        // Calculate new node height based on textarea height
        // The textarea height + header + padding + other fields
        const textareaHeight = event.detail.height;
        const headerHeight = 90; // Approximate header height (scaled 1.5x)
        const padding = 36; // Top and bottom padding (scaled 1.5x)
        const otherFieldsHeight = (fields.length - 1) * 90; // Approximate height for other fields (scaled 1.5x)
        const newHeight = headerHeight + padding + textareaHeight + otherFieldsHeight;
        
        // Update node height while preserving position
        onNodesChange([{
          type: 'update',
          id,
          position: currentNode.position, // Explicitly preserve position
          height: Math.max(120, newHeight), // Ensure minimum height (scaled 1.5x)
          data: {
            ...data,
            manuallyResized: true
          }
        }]);
      }
    };

    window.addEventListener('textarea-manual-resize', handleTextareaResize);
    return () => {
      window.removeEventListener('textarea-manual-resize', handleTextareaResize);
    };
  }, [id, data, currentNode, fields.length, onNodesChange]);

  const handleDelete = useCallback((e) => {
    e.stopPropagation();
    onNodesChange([{ type: 'remove', id }]);
  }, [id, onNodesChange]);

  const handleResizeStart = useCallback(() => {
    // Mark node as manually resized when user starts resizing
    if (!data?.manuallyResized) {
      onNodesChange([{
        type: 'update',
        id,
        data: {
          ...data,
          manuallyResized: true
        }
      }]);
    }
  }, [id, data, onNodesChange]);

  const handleVariableSelect = useCallback((variable, fieldName, cursorPos) => {
    const currentValue = fieldValues[fieldName] || '';
    const beforeCursor = currentValue.substring(0, cursorPos - 2);
    const afterCursor = currentValue.substring(cursorPos);
    const newValue = beforeCursor + variable + afterCursor;
    
    handleFieldChange(fieldName, newValue);
    
    setTimeout(() => {
      const input = fieldRefs.current[fieldName];
      if (input) {
        const newCursorPos = beforeCursor.length + variable.length;
        input.setSelectionRange(newCursorPos, newCursorPos);
        input.focus();
      }
    }, 0);
  }, [fieldValues, handleFieldChange]);

  const handleVariableDetect = useCallback((element, newValue, cursorPos, fieldName) => {
    const isBuilderOpen = variableBuilder.state.isOpen && 
                          variableBuilder.state.activeField === fieldName;
    
    if (variableBuilder.detectDoubleBrace(newValue, cursorPos)) {
      variableBuilder.open(fieldName, cursorPos, element);
    } else if (isBuilderOpen) {
      variableBuilder.checkAndClose(newValue, variableBuilder.state.cursorPosition);
    }
  }, [variableBuilder]);

  const handleKeyDown = useCallback((e, fieldName) => {
    if (e.key === '{') {
      const inputElement = e.target;
      const currentValue = inputElement.value;
      const cursorPos = inputElement.selectionStart || currentValue.length;
      
      if (cursorPos > 0 && currentValue[cursorPos - 1] === '{') {
        setTimeout(() => {
          if (variableBuilder.detectDoubleBrace(inputElement.value, inputElement.selectionStart)) {
            variableBuilder.open(fieldName, inputElement.selectionStart, inputElement);
          }
        }, 50);
      }
    }
  }, [variableBuilder]);

  const renderField = (field) => {
    const value = fieldValues[field.name] ?? '';
    const commonProps = {
      field,
      value,
      onChange: (val) => handleFieldChange(field.name, val),
      onVariableDetect: (el, val, pos) => handleVariableDetect(el, val, pos, field.name),
      onKeyDown: (e) => handleKeyDown(e, field.name),
      fieldRef: (el) => { fieldRefs.current[field.name] = el; }
    };

    switch (field.type) {
      case 'text':
        return <TextField key={field.name} {...commonProps} />;
      case 'textarea':
        return <TextareaField key={field.name} {...commonProps} />;
      case 'select':
        return <SelectField key={field.name} field={field} value={value} onChange={commonProps.onChange} />;
      case 'number':
        return <NumberField key={field.name} field={field} value={value} onChange={commonProps.onChange} />;
      case 'checkbox':
        return <CheckboxField key={field.name} field={field} value={value} onChange={commonProps.onChange} />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={nodeContainerRef}
      className="relative bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-150 overflow-visible"
      style={{ width: `${currentWidth}px`, ...heightStyle }}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={225}
        minHeight={120}
        onResizeStart={handleResizeStart}
        lineClassName="border-vs-purple-400"
        handleClassName="w-3 h-3 bg-vs-purple-500 border-2 border-white rounded-sm"
        lineStyle={{ borderWidth: 1, borderRadius: '0.75rem' }}
        handleStyle={{ borderRadius: '3px' }}
      />
      
      <NodeHeader
        title={title}
        icon={Icon}
        description={description}
        onDelete={handleDelete}
      />

      {inputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={handle.position || Position.Left}
          id={`${id}-${handle.id}`}
          style={{ ...HANDLE_STYLE, ...handle.style }}
        />
      ))}

      {fields.length > 0 && (
        <div className="p-5 bg-white space-y-4 rounded-b-xl" style={{ overflow: 'visible' }}>
          {fields.map(renderField)}
        </div>
      )}

      {outputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="source"
          position={handle.position || Position.Right}
          id={`${id}-${handle.id}`}
          style={{ ...HANDLE_STYLE, ...handle.style }}
        />
      ))}

      <VariableBuilder
        isOpen={variableBuilder.state.isOpen}
        onClose={variableBuilder.close}
        onSelect={(variable) => handleVariableSelect(
          variable, 
          variableBuilder.state.activeField, 
          variableBuilder.state.cursorPosition
        )}
        position={variableBuilder.state.position}
        currentNodeId={id}
        zoom={currentZoom}
      />
    </div>
  );
};
