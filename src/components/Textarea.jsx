import React from 'react';

/**
 * Reusable Textarea component for forms.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the textarea.
 * @param {string} props.id - The unique ID for the textarea.
 * @param {object} props.register - React Hook Form register function.
 * @param {object} [props.error] - React Hook Form error object for this field.
 * @param {string} [props.placeholder] - Placeholder text for the textarea.
 * @param {string} [props.className] - Additional CSS classes for the textarea.
 * @param {number} [props.rows] - Number of rows for the textarea.
 */
function Textarea({ label, id, register, error, placeholder, className = '', rows = 4, ...props }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-dark text-sm font-bold mb-2">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        className={`shadow appearance-none border rounded w-full py-3 px-4 text-dark leading-tight focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300'
        } ${className}`}
        {...register}
        {...props}
      ></textarea>
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
}

export default Textarea;