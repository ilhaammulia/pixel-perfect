import * as React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({className = '', ...props}, ref) => {
        return (
            <button
                ref={ref}
                className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm text-[#1F2128] font-normal bg-[#FFCE22] hover:bg-[#FFD84D] active:bg-[#FFCE22] rounded ${className}`}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
