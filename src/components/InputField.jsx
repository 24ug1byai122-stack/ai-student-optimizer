import React from 'react';

function InputField({ label, type = 'text', ...props }) {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-2 font-semibold">{label}</label>
      <input
        type={type}
        className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        {...props}
      />
    </div>
  );
}

export default InputField;
