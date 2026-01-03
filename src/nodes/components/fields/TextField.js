import React from 'react';

export const TextField = ({
  field,
  value,
  onChange,
  onVariableDetect,
  onKeyDown,
  fieldRef
}) => {
  const showLabel = field.name !== 'nodeName' && 
                    field.name !== 'inputName' && 
                    field.name !== 'outputName';

  return (
    <div className="relative mb-6">
      {showLabel && (
        <label className="block mb-2 text-sm font-medium text-gray-500">
          {field.label}
        </label>
      )}
      <input
        ref={fieldRef}
        type="text"
        value={value}
        onChange={(e) => {
          const newValue = e.target.value;
          const cursorPos = e.target.selectionStart || newValue.length;
          onChange(newValue);
          onVariableDetect?.(e.target, newValue, cursorPos);
        }}
        onKeyDown={onKeyDown}
        placeholder={field.placeholder}
        className="w-full px-4 py-3 text-base bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-vs-purple-500/20 focus:border-vs-purple-400 transition-all placeholder:text-gray-400"
      />
    </div>
  );
};

