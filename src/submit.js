// submit.js
// Submit button component that sends pipeline data to backend for analysis

import { useState } from 'react';
import { PipelineModal } from './components/PipelineModal';
import { useStore } from './store';

export const SubmitButton = () => {
    const { nodes, edges } = useStore();
    const [isLoading, setIsLoading] = useState(false);
    const [modalState, setModalState] = useState({
        isOpen: false,
        data: null,
        error: null
    });

    const handleSubmit = async () => {
        // Prevent double submission
        if (isLoading) return;

        setIsLoading(true);

        try {
            // Prepare pipeline data
            const pipelineData = {
                nodes: nodes.map(node => ({
                    id: node.id,
                    type: node.type,
                    position: node.position,
                    data: node.data
                })),
                edges: edges.map(edge => ({
                    id: edge.id,
                    source: edge.source,
                    target: edge.target,
                    sourceHandle: edge.sourceHandle,
                    targetHandle: edge.targetHandle
                }))
            };
            console.log('pipelineData', pipelineData);

            // Send to backend
            const API_URL = process.env.REACT_APP_API_URL || 'https://workflow-p6bz.onrender.com';
            const response = await fetch(`${API_URL}/pipelines/parse`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pipelineData)
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const result = await response.json();

            // Show success modal with results
            setModalState({
                isOpen: true,
                data: result,
                error: null
            });

        } catch (error) {
            console.error('Pipeline submission error:', error);
            // Show error modal
            setModalState({
                isOpen: true,
                data: null,
                error: error
            });
        } finally {
            setIsLoading(false);
        }
    };

    const closeModal = () => {
        setModalState(prev => ({ ...prev, isOpen: false }));
    };

    return (
        <>
            <div className="flex items-center justify-center py-2.5 px-4 bg-white border-t border-gray-100">
                <button 
                    type="button"
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={`
                        flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg
                        transition-all duration-150 
                        focus:outline-none focus:ring-2 focus:ring-vs-purple-500/30 focus:ring-offset-2
                        ${isLoading 
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                            : 'bg-vs-purple-500 text-white hover:bg-vs-purple-600 shadow-sm hover:shadow'
                        }
                    `}
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                <circle 
                                    className="opacity-25" 
                                    cx="12" 
                                    cy="12" 
                                    r="10" 
                                    stroke="currentColor" 
                                    strokeWidth="4"
                                    fill="none"
                                />
                                <path 
                                    className="opacity-75" 
                                    fill="currentColor" 
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                />
                            </svg>
                            <span>Analyzing...</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Run Pipeline</span>
                        </>
                    )}
                </button>
            </div>

            <PipelineModal 
                isOpen={modalState.isOpen}
                onClose={closeModal}
                data={modalState.data}
                error={modalState.error}
            />
        </>
    );
};
