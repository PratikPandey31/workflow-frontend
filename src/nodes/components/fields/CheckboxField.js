import React from 'react';

export const CheckboxField = ({ field, value, onChange }) => {
  return (
    <div className="mb-6">
      <label className="flex items-center text-base text-gray-700 cursor-pointer group">
        <input
          type="checkbox"
          checked={value || false}
          onChange={(e) => onChange(e.target.checked)}
          className="mr-4 w-5 h-5 text-vs-purple-600 border-gray-300 rounded focus:ring-vs-purple-500 focus:ring-2 cursor-pointer"
        />
        <span className="group-hover:text-gray-900 transition-colors">{field.label}</span>
      </label>
    </div>
  );
};

