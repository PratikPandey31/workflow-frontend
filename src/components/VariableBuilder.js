// VariableBuilder.js
// Component for building variable references using {{ }} syntax

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from '../store';

// Map node types to their output handles configuration
const getNodeOutputHandles = (nodeType) => {
  // This maps node types to their output handle configurations
  // We'll need to match the structure from each node's config
  const outputHandlesMap = {
    customInput: [
      { id: 'value', label: 'text' }
    ],
    customOutput: [], // Output nodes have no outputs
    text: [
      { id: 'output', label: 'output' }
    ],
    llm: [
      { id: 'response', label: 'response' }
    ],
    condition: [
      { id: 'true', label: 'true' },
      { id: 'false', label: 'false' }
    ],
    transform: [
      { id: 'output', label: 'output' }
    ],
    filter: [
      { id: 'filtered', label: 'filtered' },
      { id: 'rejected', label: 'rejected' }
    ],
    merge: [
      { id: 'merged', label: 'merged' }
    ],
    delay: [
      { id: 'output', label: 'output' }
    ]
  };

  return outputHandlesMap[nodeType] || [];
};

export const VariableBuilder = ({ 
  isOpen, 
  onClose, 
  onSelect, 
  position,
  currentNodeId,
  zoom = 1
}) => {
  const { nodes } = useStore();
  const [step, setStep] = useState(1); // 1 = Select Node, 2 = Select Output
  const [selectedNode, setSelectedNode] = useState(null);
  const popupRef = useRef(null);

  // Get all nodes except the current one, and filter out nodes without outputs
  const availableNodes = nodes
    .filter(node => node.id !== currentNodeId)
    .map(node => {
      const nodeName = node.data?.nodeName || node.data?.inputName || node.data?.outputName || node.id;
      const outputHandles = getNodeOutputHandles(node.type);
      return {
        id: node.id,
        name: nodeName,
        type: node.type,
        outputHandles: outputHandles
      };
    })
    .filter(node => node.outputHandles.length > 0); // Only show nodes with outputs

  // Handle node selection
  const handleNodeSelect = (node) => {
    setSelectedNode(node);
    setStep(2);
  };

  // Handle output selection
  const handleOutputSelect = (outputHandle) => {
    const variable = `{{${selectedNode.name}.${outputHandle.id}}}`;
    onSelect(variable);
    onClose();
    // Reset state
    setStep(1);
    setSelectedNode(null);
  };

  // Close on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Don't close if clicking on input/textarea elements (they might trigger the popup)
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        onClose();
        setStep(1);
        setSelectedNode(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
        setStep(1);
        setSelectedNode(null);
      }
    };

    if (isOpen) {
      // Add a small delay to prevent immediate closure when popup opens
      const timeoutId = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
      }, 100);
      
      return () => {
        clearTimeout(timeoutId);
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const outputHandles = selectedNode ? selectedNode.outputHandles : [];

  // Calculate base size (smaller) and scale with zoom
  const baseScale = 0.85; // Make it 15% smaller
  const finalScale = baseScale * zoom;
  
  const popupContent = (
    <div
      ref={popupRef}
      className="fixed z-[9999] bg-white border border-gray-200 rounded-xl shadow-lg"
      style={{
        left: `${position?.x || 0}px`,
        top: `${position?.y || 0}px`,
        transform: `scale(${finalScale})`,
        transformOrigin: 'top left',
        width: '200px',
        padding: '12px',
      }}
    >
      {/* Step Indicators */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${
            step >= 1 ? 'bg-vs-purple-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            1
          </div>
          <span className={`text-xs font-medium ${
            step >= 1 ? 'text-vs-purple-600' : 'text-gray-500'
          }`}>
            Select Node
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold ${
            step >= 2 ? 'bg-vs-purple-600 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            2
          </div>
          <span className={`text-xs font-medium ${
            step >= 2 ? 'text-vs-purple-600' : 'text-gray-500'
          }`}>
            Select Output
          </span>
        </div>
      </div>

      {/* Step 1: Node Selection */}
      {step === 1 && (
        <div>
          {availableNodes.length === 0 ? (
            <div className="text-xs text-gray-500 text-center py-3">
              No nodes with outputs available
            </div>
          ) : (
            <div className="space-y-1.5 max-h-48 overflow-y-auto">
              {availableNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => handleNodeSelect(node)}
                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-vs-purple-50 border border-transparent hover:border-vs-purple-200 transition-all text-left"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-vs-purple-100 flex items-center justify-center">
                      <svg className="w-3 h-3 text-vs-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-gray-900">{node.name}</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-vs-purple-100 text-vs-purple-700 font-medium">
                    {node.type === 'customInput' ? 'Input' : 
                     node.type === 'customOutput' ? 'Output' :
                     node.type.charAt(0).toUpperCase() + node.type.slice(1)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step 2: Output Selection */}
      {step === 2 && selectedNode && (
        <div>
          <button
            onClick={() => {
              setStep(1);
              setSelectedNode(null);
            }}
            className="mb-2 text-xs text-vs-purple-600 hover:text-vs-purple-700 flex items-center gap-1"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <div className="mb-2 text-xs font-medium text-gray-700">
            Select output from <span className="text-vs-purple-600">{selectedNode.name}</span>
          </div>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {outputHandles.map((handle) => (
              <button
                key={handle.id}
                onClick={() => handleOutputSelect(handle)}
                className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-vs-purple-50 border border-transparent hover:border-vs-purple-200 transition-all text-left"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-vs-purple-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-vs-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-medium text-gray-900">{handle.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  // Render using portal to escape ReactFlow's event handling
  return createPortal(popupContent, document.body);
};

