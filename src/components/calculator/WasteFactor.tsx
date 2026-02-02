import * as React from 'react';
import { UseFormRegister, UseFormWatch } from 'react-hook-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { CalculatorInputs } from '@/lib/types';
import { Trash2 } from 'lucide-react';

interface WasteFactorProps {
    register: UseFormRegister<CalculatorInputs>;
    watch: UseFormWatch<CalculatorInputs>;
    setValue: (name: keyof CalculatorInputs, value: any) => void;
}

export function WasteFactor({ register, watch, setValue }: WasteFactorProps) {
    const wasteValue = watch('wasteFactor');

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue('wasteFactor', parseInt(e.target.value));
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Trash2 className="h-5 w-5" />
                    Waste Factor
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex justify-between items-center">
                    <Label>Estimated Waste</Label>
                    <span className="text-2xl font-bold text-primary">{wasteValue}%</span>
                </div>

                {/* Hidden input to register with hook form */}
                <input type="hidden" {...register('wasteFactor', { valueAsNumber: true })} />

                <Slider
                    value={wasteValue}
                    onChange={handleSliderChange}
                    min={0}
                    max={30}
                    step={1}
                />

                <p className="text-sm text-muted-foreground">
                    Recommended: 10-15% for simple roofs, 15-20% for valleys and dormers.
                </p>
            </CardContent>
        </Card>
    );
}
