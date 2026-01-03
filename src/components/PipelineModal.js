// PipelineModal.js
// Beautiful modal component for displaying pipeline analysis results

import { useEffect } from 'react';
import { createPortal } from 'react-dom';

/**
 * PipelineModal - Displays pipeline analysis results in a beautiful modal
 * 
 * @param {boolean} isOpen - Whether the modal is open
 * @param {function} onClose - Function to close the modal
 * @param {object} data - Pipeline analysis data { num_nodes, num_edges, is_dag }
 * @param {object} error - Error object if request failed
 */
export const PipelineModal = ({ isOpen, onClose, data, error }) => {

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isDAG = data?.is_dag;

  const modalContent = (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 animate-fadeIn"
        style={{ animation: 'fadeIn 0.2s ease-out' }}
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-scaleIn"
        style={{ animation: 'scaleIn 0.3s ease-out' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with gradient */}
        <div className={`relative px-6 pt-8 pb-6 ${
          error 
            ? 'bg-gradient-to-br from-red-500 to-red-600' 
            : isDAG 
              ? 'bg-gradient-to-br from-vs-purple-500 to-vs-purple-700'
              : 'bg-gradient-to-br from-amber-500 to-orange-600'
        }`}>
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          
          {/* Close button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Icon */}
          <div className="relative flex justify-center mb-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              error 
                ? 'bg-red-400/30' 
                : isDAG 
                  ? 'bg-white/20'
                  : 'bg-amber-400/30'
            }`}>
              {error ? (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              ) : isDAG ? (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </div>
          </div>

          {/* Title */}
          <h2 className="relative text-center text-xl font-bold text-white">
            {error ? 'Connection Error' : 'Pipeline Analysis'}
          </h2>
          <p className="relative text-center text-white/80 text-sm mt-1">
            {error 
              ? 'Failed to analyze pipeline' 
              : isDAG 
                ? 'Your pipeline is valid!' 
                : 'Pipeline has issues'}
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          {error ? (
            <div className="text-center">
              <p className="text-gray-600 mb-4">{error.message}</p>
              <p className="text-sm text-gray-500">
                Please ensure the backend server is running on port 8000.
              </p>
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {/* Nodes */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div className="text-2xl font-bold text-blue-700">{data?.num_nodes || 0}</div>
                  <div className="text-xs text-blue-600 font-medium">Nodes</div>
                </div>

                {/* Edges */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 text-center">
                  <div className="w-10 h-10 mx-auto mb-2 bg-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <div className="text-2xl font-bold text-purple-700">{data?.num_edges || 0}</div>
                  <div className="text-xs text-purple-600 font-medium">Edges</div>
                </div>

                {/* DAG Status */}
                <div className={`rounded-xl p-4 text-center ${
                  isDAG 
                    ? 'bg-gradient-to-br from-green-50 to-green-100' 
                    : 'bg-gradient-to-br from-red-50 to-red-100'
                }`}>
                  <div className={`w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center ${
                    isDAG ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {isDAG ? (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div className={`text-2xl font-bold ${isDAG ? 'text-green-700' : 'text-red-700'}`}>
                    {isDAG ? 'Yes' : 'No'}
                  </div>
                  <div className={`text-xs font-medium ${isDAG ? 'text-green-600' : 'text-red-600'}`}>
                    Valid DAG
                  </div>
                </div>
              </div>

              {/* Status Message */}
              <div className={`rounded-xl p-4 ${
                isDAG 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-amber-50 border border-amber-200'
              }`}>
                <div className="flex items-start gap-3">
                  {isDAG ? (
                    <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  )}
                  <div>
                    <h4 className={`font-semibold text-sm ${isDAG ? 'text-green-800' : 'text-amber-800'}`}>
                      {isDAG ? 'Pipeline Valid' : 'Cycle Detected'}
                    </h4>
                    <p className={`text-sm mt-1 ${isDAG ? 'text-green-700' : 'text-amber-700'}`}>
                      {isDAG 
                        ? 'Your pipeline has no cycles and can be executed in topological order.'
                        : 'Your pipeline contains cycles which may cause infinite loops during execution.'}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
              error 
                ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700'
                : isDAG 
                  ? 'bg-gradient-to-r from-vs-purple-500 to-vs-purple-600 hover:from-vs-purple-600 hover:to-vs-purple-700'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
            } shadow-lg`}
          >
            {error ? 'Try Again' : 'Got It'}
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0; 
            transform: scale(0.9) translateY(10px); 
          }
          to { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
          }
        }
      `}</style>
    </div>
  );

  return createPortal(modalContent, document.body);
};

