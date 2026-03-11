import React from 'react';

const Button = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    className = '',
    disabled = false
}) => {
    const baseStyle = "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-secondary text-white hover:bg-blue-700 focus:ring-blue-500",
        secondary: "bg-white text-secondary border border-secondary hover:bg-blue-50 focus:ring-blue-500",
        danger: "bg-danger text-white hover:bg-red-600 focus:ring-red-500",
        success: "bg-success text-white hover:bg-green-600 focus:ring-green-500",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyle} ${variants[variant]} ${className}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;
