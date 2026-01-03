import React from 'react';

const getTextSegments = (text) => {
  if (!text) return [{ type: 'text', content: '' }];
  const segments = [];
  const variableRegex = /\{\{([^}]+)\}\}/g;
  let lastIndex = 0;
  let match;
  
  while ((match = variableRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: text.substring(lastIndex, match.index)
      });
    }
    segments.push({
      type: 'variable',
      content: match[1],
      fullMatch: match[0]
    });
    lastIndex = match.index + match[0].length;
  }
  
  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      content: text.substring(lastIndex)
    });
  }
  
  return segments.length > 0 ? segments : [{ type: 'text', content: text }];
};

export const VariableBadgeOverlay = ({ value, onChange }) => {
  const segments = getTextSegments(value);
  
  return (
    <div 
      className="absolute inset-0 pointer-events-none z-10 px-4 py-3.5 overflow-hidden"
      style={{
        whiteSpace: 'pre-wrap',
        wordWrap: 'break-word',
        lineHeight: '1.5',
        fontSize: '16px',
        fontFamily: 'inherit'
      }}
    >
      {segments.map((segment, idx) => {
        if (segment.type === 'variable') {
          return (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-purple-700 text-sm font-medium mr-1.5 pointer-events-auto align-middle"
              style={{ color: '#7c3aed', verticalAlign: 'middle' }}
            >
              {segment.content}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const newValue = value.replace(segment.fullMatch, '');
                  onChange(newValue);
                }}
                className="hover:bg-pink-200 rounded-full p-0.5 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </span>
          );
        }
        return <span key={idx} style={{ color: '#111827' }}>{segment.content}</span>;
      })}
    </div>
  );
};

