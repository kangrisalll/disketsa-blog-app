import React from 'react';

const Input = ({ placeholder, className, ...props }) => {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className={`w-full px-4 py-2 rounded-md text-[#7d7d7d] focus:outline-none ${className}`}
      {...props}
    />
  );
};

export default Input;