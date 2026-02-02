import * as React from 'react';
import { cn } from '@/lib/utils';

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
    value: number;
    min?: number;
    max?: number;
    step?: number;
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
    ({ className, value, min = 0, max = 100, ...props }, ref) => {
        // Calculate percentage for background fill
        const percentage = ((value - min) / (max - min)) * 100;

        return (
            <div className="relative w-full h-6 flex items-center">
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    ref={ref}
                    className={cn(
                        'w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                        className
                    )}
                    style={{
                        background: `linear-gradient(to right, hsl(var(--primary)) ${percentage}%, hsl(var(--secondary)) ${percentage}%)`,
                    }}
                    {...props}
                />
                <style jsx>{`
          input[type='range']::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #ffffff;
            border: 2px solid hsl(var(--primary));
            margin-top: -6px; /* You need to specify a margin in Chrome, but in Firefox and IE it is automatic */
          }
          input[type='range']::-moz-range-thumb {
              height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #ffffff;
            border: 2px solid hsl(var(--primary));
          }
        `}</style>
            </div>
        );
    }
);
Slider.displayName = 'Slider';

export { Slider };
