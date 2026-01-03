import React from 'react';

export const NumberField = ({ field, value, onChange }) => {
  return (
    <div className="mb-6">
      <label className="block mb-3 text-sm font-semibold text-gray-700">
        {field.label}:
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        placeholder={field.placeholder}
        min={field.min}
        max={field.max}
        step={field.step}
        className="w-full px-4 py-3 text-base bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-vs-purple-500/20 focus:border-vs-purple-400 transition-all placeholder:text-gray-400"
      />
    </div>
  );
};

