import React from 'react';

const FormInput = ({ 
  variant = 'text', 
  label, 
  placeholder, 
  value, 
  onChange, 
  required = false,
  error,
  options = [],
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent';
  const errorClasses = error ? 'border-red-500 focus:ring-red-500' : '';
  
  const renderInput = () => {
    switch (variant) {
      case 'textarea':
        return (
          <textarea
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className={`${baseClasses} ${errorClasses} ${className} resize-vertical`}
            rows={4}
            {...props}
          />
        );
      case 'select':
        return (
          <select
            value={value}
            onChange={onChange}
            required={required}
            className={`${baseClasses} ${errorClasses} ${className}`}
            {...props}
          >
            <option value="">{placeholder || 'Select an option'}</option>
            {options.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {options.map((option, index) => (
              <label key={index} className="flex items-center space-x-2">
                <input
                  type="radio"
                  value={option.value}
                  checked={value === option.value}
                  onChange={onChange}
                  required={required}
                  className="text-primary focus:ring-primary"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        );
      default:
        return (
          <input
            type={variant}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className={`${baseClasses} ${errorClasses} ${className}`}
            {...props}
          />
        );
    }
  };
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      {renderInput()}
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default FormInput;