import * as React from 'react';
import { UseFormRegister, FieldErrors, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CalculatorInputs } from '@/lib/types';
import { Ruler } from 'lucide-react';

interface RoofDimensionsProps {
    register: UseFormRegister<CalculatorInputs>;
    errors: FieldErrors<CalculatorInputs>;
    watch: UseFormWatch<CalculatorInputs>;
    setValue: UseFormSetValue<CalculatorInputs>;
}

export function RoofDimensions({ register, errors, watch, setValue }: RoofDimensionsProps) {
    // Watch unit system to toggle labels
    const unitSystem = watch('unitSystem') || 'imperial';
    const isMetric = unitSystem === 'metric';

    const dimUnit = isMetric ? 'm' : 'ft';
    const smallUnit = isMetric ? 'cm' : 'in';
    const areaUnit = isMetric ? 'm²' : 'sq ft';

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Ruler className="h-5 w-5" />
                    Roof Dimensions
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6">

                {/* Unit System Toggle */}
                <div className="flex bg-muted p-1 rounded-lg mb-2">
                    <button
                        type="button"
                        onClick={() => setValue('unitSystem', 'imperial')}
                        className={`flex-1 py-1 text-sm font-medium rounded-md transition-all ${!isMetric ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Imperial (ft, in)
                    </button>
                    <button
                        type="button"
                        onClick={() => setValue('unitSystem', 'metric')}
                        className={`flex-1 py-1 text-sm font-medium rounded-md transition-all ${isMetric ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        Metric (m, cm)
                    </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            Roof Length
                            <span className="text-xs text-muted-foreground font-normal">(Ridge)</span>
                        </Label>
                        <div className="relative">
                            <Input
                                type="number"
                                placeholder={isMetric ? "10" : "30"}
                                {...register('length', { valueAsNumber: true, min: 1 })}
                                className={errors.length ? "border-destructive" : ""}
                            />
                            <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">{dimUnit}</div>
                        </div>
                        {errors.length && (
                            <span className="text-xs text-destructive">{errors.length.message}</span>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            Roof Width
                            <span className="text-xs text-muted-foreground font-normal">(Base)</span>
                        </Label>
                        <div className="relative">
                            <Input
                                type="number"
                                placeholder={isMetric ? "12" : "40"}
                                {...register('width', { valueAsNumber: true, min: 1 })}
                                className={errors.width ? "border-destructive" : ""}
                            />
                            <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">{dimUnit}</div>
                        </div>
                        {errors.width && (
                            <span className="text-xs text-destructive">{errors.width.message}</span>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap">
                            Eave Overhang
                            <span className="hidden sm:inline text-xs text-muted-foreground font-normal">(Sides)</span>
                        </Label>
                        <div className="relative">
                            <Input
                                type="number"
                                placeholder={isMetric ? "30" : "12"}
                                {...register('eaveOverhang', { valueAsNumber: true })}
                            />
                            <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">{smallUnit}</div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap">
                            Rake Overhang
                            <span className="hidden sm:inline text-xs text-muted-foreground font-normal">(Ends)</span>
                        </Label>
                        <div className="relative">
                            <Input
                                type="number"
                                placeholder={isMetric ? "30" : "12"}
                                {...register('rakeOverhang', { valueAsNumber: true })}
                            />
                            <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">{smallUnit}</div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Openings / Subtractions
                        <span className="text-xs text-muted-foreground font-normal">(Chimneys, etc)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('subtractedArea', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">{areaUnit}</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
