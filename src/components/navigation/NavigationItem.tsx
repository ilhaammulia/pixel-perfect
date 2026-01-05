import * as React from "react";
import {Checkbox} from "../checkbox";

type NavigationItemProps = React.InputHTMLAttributes<HTMLInputElement> & {
    isChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
};

export const NavigationItem = React.forwardRef<HTMLInputElement, NavigationItemProps>(
    ({isChecked = false, onCheckedChange, ...props}, ref) => {

        const handleCheckedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.checked;
            onCheckedChange && onCheckedChange(value);
        }

        return (
            <div className="flex justify-between items-center" {...props}>
                {props.children}
                <Checkbox checked={isChecked} onChange={handleCheckedChange} />
            </div>
        )
    }
);

NavigationItem.displayName = 'NavigationItem';