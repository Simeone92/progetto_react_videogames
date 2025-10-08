import React from 'react';

export default function InputField({
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  loading,
  autoComplete,
  placeholder,
  tooltip,
}) {
  const isValid = !error && value.trim().length > 0;
  const showError = error && value.trim().length > 0;

  return (
    <div className="form-control w-full">
      <label htmlFor={name} className="label">
        <span className="label-text text-gray-700 font-semibold" title={tooltip || ''}>
          {label}
        </span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        disabled={loading}
        autoComplete={autoComplete || getAutoComplete(name, type)}
        placeholder={placeholder}
        className={`input input-bordered w-full transition duration-200
          ${showError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
          ${isValid ? 'border-green-500 focus:border-green-500 focus:ring-green-500' : ''}
        `}
      />
      {tooltip && (
        <p className="text-xs text-gray-500 mt-1">
          {tooltip}
        </p>
      )}
      {showError && <p className="text-red-500 text-sm pt-1">{error}</p>}
    </div>
  );
}

function getAutoComplete(name, type) {
  if (type === 'password') {
    if (name.toLowerCase().includes('new') || name === 'password') {
      return 'new-password';
    } else {
      return 'current-password';
    }
  }
  if (name === 'email') return 'email';
  if (name === 'username') return 'username';
  if (name === 'firstName') return 'given-name';
  if (name === 'lastName') return 'family-name';
  return 'on';
}
