import * as React from 'react';

type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({...props}, ref) => {
        return (
            <div className="inline-flex items-center">
                <label className="flex items-center cursor-pointer relative">
                    <input ref={ref} {...props} type="checkbox" className="peer h-[25px] w-[25px] cursor-pointer transition-all appearance-none rounded-md shadow hover:shadow-md border border-slate-300 checked:bg-[#2d6ef3] checked:border-bg-[#2d6ef3] checked:hover:bg-[#5488f7] checked:hover:border-bg-[#5488f7]"/>
                    <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" strokeWidth="2" strokeLinecap="round" stroke-line-join="round"
                             className="lucide lucide-check-icon lucide-check"><path d="M20 6 9 17l-5-5"/>
                        </svg>
                    </span>
                </label>
            </div>
        )
    }
);

Checkbox.displayName = 'Checkbox';
