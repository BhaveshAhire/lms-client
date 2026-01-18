import React from "react";

type Props = {
    title: string;
    className?: string;
    variant?: "primary" | "outline";
    disabled?: boolean;
    onClick?: (e?: any) => void;
    type?: "button" | "submit" | "reset";
};

const CustomButton = ({
    title,
    className,
    variant = "primary",
    disabled,
    onClick,
    type = "button",
}: Props) => {
    const baseClasses =
        "flex flex-row justify-center items-center py-3 px-6 rounded-full cursor-pointer min-w-[150px] w-full mt-5 font-Poppins font-semibold transition-opacity duration-200";

    const variants = {
        primary: "bg-primary text-white hover:opacity-90",
        outline: "border border-primary text-primary hover:bg-primary/10",
    };

    return (
        <button
            type={type}
            className={`${baseClasses} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""
                } ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {title}
        </button>
    );
};

export default CustomButton;
