import * as React from "react";
import { getSvgPath } from "figma-squircle";
import { cn } from "./utils";

/**
 * Background layer clipped to an Apple-style continuous squircle using
 * `figma-squircle`, matching the full bounds of its positioned parent.
 */
export function Squircle({
    className,
    cornerRadius = 28,
    cornerSmoothing = 0.85,
    style,
    ...props
}) {
    const ref = React.useRef(null);
    const [clipPath, setClipPath] = React.useState("");

    React.useEffect(() => {
        const el = ref.current;
        if (!el)
            return;

        const updatePath = () => {
            const width = el.clientWidth;
            const height = el.clientHeight;
            if (width <= 0 || height <= 0)
                return;
            const path = getSvgPath({
                width,
                height,
                cornerRadius: Math.min(cornerRadius, width / 2, height / 2),
                cornerSmoothing,
            });
            setClipPath(`path('${path}')`);
        };

        updatePath();

        if (typeof ResizeObserver === "undefined")
            return;
        const observer = new ResizeObserver(updatePath);
        observer.observe(el);
        return () => observer.disconnect();
    }, [cornerRadius, cornerSmoothing]);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
            style={{
                ...(clipPath ? { clipPath, WebkitClipPath: clipPath } : { borderRadius: `${cornerRadius}px` }),
                ...style,
            }}
            {...props}
        />
    );
}

export default Squircle;
