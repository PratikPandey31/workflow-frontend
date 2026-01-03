import React, { useEffect, useRef, useState } from 'react';

export const SelectField = ({ field, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const selectedOption = field.options?.find(opt => (opt.value || opt) === value) || field.options?.[0];
  const displayValue = selectedOption?.label || selectedOption || value;

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="mb-6">
      <label className="block mb-3 text-sm font-semibold text-gray-700">
        {field.label}:
      </label>
      <div className="relative" ref={dropdownRef}>
        {/* Selected Value Display */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3.5 text-base text-gray-900 bg-white border border-gray-200 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-vs-purple-500/30 focus:border-vs-purple-400 
                     transition-all duration-150 cursor-pointer hover:border-vs-purple-300 hover:bg-gray-50
                     flex items-center justify-between shadow-sm"
        >
          <span className="truncate">{displayValue}</span>
          <svg 
            className={`w-5 h-5 text-vs-purple-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown Menu - Positioned below, allowed to overflow node boundaries */}
        {isOpen && (
          <div className="absolute z-[9999] w-full top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg 
                         overflow-hidden transition-all duration-200 ease-out">
            <div className="py-1">
              {field.options?.map((option, index) => {
                const optionValue = option.value || option;
                const optionLabel = option.label || option;
                const isSelected = value === optionValue;

                return (
                  <button
                    key={optionValue || index}
                    type="button"
                    onClick={() => handleSelect(optionValue)}
                    className={`w-full px-4 py-3.5 text-base text-left transition-colors duration-150
                              ${isSelected 
                                ? 'bg-vs-purple-500 text-white font-medium' 
                                : 'text-gray-700 hover:bg-vs-purple-50 hover:text-vs-purple-700'
                              }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{optionLabel}</span>
                      {isSelected && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

