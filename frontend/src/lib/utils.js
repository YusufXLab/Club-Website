import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind CSS class names cleanly, resolving conflicts. */
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

/** Return a debounced copy of `value` after `delay` ms of inactivity. */
export function useDebouncedValue(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedValue(value);
        }, delay);
        return () => window.clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}
