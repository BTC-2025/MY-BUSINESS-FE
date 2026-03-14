import React from 'react';
import Input from './Input';
// Assuming you have or will build Select/Checkbox components, or we can use generic HTML ones for now
// For this exact implementation we will mix custom components and native HTML to demonstrate the concept

const DynamicFormRenderer = ({ fields, register, errors }) => {
  if (!fields || fields.length === 0) return null;

  return (
    <div className="space-y-4 bg-gray-50 p-6 rounded-lg border border-gray-200 mt-6">
      <h3 className="text-lg font-medium text-gray-900 border-b pb-2 mb-4">Category Specific Details</h3>
      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
        {fields.map((field) => {
          const fieldId = `dynamic_${field.name}`;
          
          // Build Validation Rules Object dynamically
          const rules = {};
          if (field.isRequired) rules.required = `${field.label} is required`;
          if (field.validationRules) {
            if (field.validationRules.min !== undefined) rules.min = { value: field.validationRules.min, message: `Minimum ${field.validationRules.min}` };
            if (field.validationRules.max !== undefined) rules.max = { value: field.validationRules.max, message: `Maximum ${field.validationRules.max}` };
            if (field.validationRules.pattern) rules.pattern = { value: new RegExp(field.validationRules.pattern), message: field.validationRules.errorMessage || 'Invalid format' };
          }

          const hasError = errors && errors[fieldId];

          switch (field.type) {
            case 'STRING':
            case 'URL':
            case 'NUMBER':
              return (
                <div key={field.name} className="col-span-1 sm:col-span-2">
                  <label htmlFor={fieldId} className="block text-sm font-medium text-gray-700">
                    {field.label} {field.isRequired && <span className="text-red-500">*</span>}
                  </label>
                  <div className="mt-1">
                    <Input
                      id={fieldId}
                      type={field.type === 'NUMBER' ? 'number' : field.type === 'URL' ? 'url' : 'text'}
                      {...register(fieldId, rules)}
                      error={hasError?.message}
                      className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                </div>
              );

            case 'BOOLEAN':
              return (
                <div key={field.name} className="col-span-1 sm:col-span-2 flex items-center mt-2">
                  <input
                    id={fieldId}
                    type="checkbox"
                    {...register(fieldId, rules)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor={fieldId} className="ml-2 block text-sm text-gray-900">
                    {field.label} {field.isRequired && <span className="text-red-500">*</span>}
                  </label>
                  {hasError && <p className="mt-2 text-sm text-red-600 ml-6">{hasError.message}</p>}
                </div>
              );

            case 'SELECT':
              return (
                <div key={field.name} className="col-span-1 sm:col-span-2">
                  <label htmlFor={fieldId} className="block text-sm font-medium text-gray-700">
                    {field.label} {field.isRequired && <span className="text-red-500">*</span>}
                  </label>
                  <div className="mt-1">
                    <select
                      id={fieldId}
                      {...register(fieldId, rules)}
                      className={`block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md ${hasError ? 'border-red-300' : ''}`}
                    >
                      <option value="">Select...</option>
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  {hasError && <p className="mt-2 text-sm text-red-600">{hasError.message}</p>}
                </div>
              );

            case 'MULTI_SELECT':
              // For react-hook-form multi-select logic natively handled via 'multiple' HTML select
              return (
                <div key={field.name} className="col-span-1 sm:col-span-2">
                  <label htmlFor={fieldId} className="block text-sm font-medium text-gray-700">
                    {field.label} (Hold Ctrl/Cmd to select multiple) {field.isRequired && <span className="text-red-500">*</span>}
                  </label>
                  <div className="mt-1">
                    <select
                      multiple
                      id={fieldId}
                      {...register(fieldId, rules)}
                      className={`block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md ${hasError ? 'border-red-300' : ''}`}
                      size={Math.min(field.options?.length || 4, 6)}
                    >
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt} className="py-1">{opt}</option>
                      ))}
                    </select>
                  </div>
                  {hasError && <p className="mt-2 text-sm text-red-600">{hasError.message}</p>}
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};

export default DynamicFormRenderer;
