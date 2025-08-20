import React from 'react';

/**
 * Reusable Input component for forms.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the input field.
 * @param {string} props.id - The unique ID for the input field.
 * @param {string} props.type - The type of input (e.g., 'text', 'email', 'password').
 * @param {object} props.register - React Hook Form register function.
 * @param {object} [props.error] - React Hook Form error object for this field.
 * @param {string} [props.placeholder] - Placeholder text for the input.
 * @param {string} [props.className] - Additional CSS classes for the input.
 */
function Input({ label, id, type = 'text', register, error, placeholder, className = '', ...props }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-dark text-sm font-bold mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`shadow appearance-none border rounded w-full py-3 px-4 text-dark leading-tight focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent ${
          error ? 'border-red-500' : 'border-gray-300'
        } ${className}`}
        {...register}
        {...props}
      />
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
}

export default Input;