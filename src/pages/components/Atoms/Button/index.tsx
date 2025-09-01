// const Button = (props) => {
//     const { children, variant = "bg-[#f3e55f]" } = props;
//     return (
//         <button className={`${variant} text-black px-6 py-2 rounded hover:bg-[#f3e55f]/90`}>
//             {children}
//         </button>
//     );   
// };

// export default Button;

// components/atoms/Button.js
import React from 'react';

const Button = ({ children, className, onClick }:any) => {
  return (
    <button
      className={`bg-[#f3e55f] text-[#000000] font-medium px-6 py-2 mt-4 w-fit ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
