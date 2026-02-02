import * as React from 'react';
import { UseFormRegister } from 'react-hook-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CalculatorInputs } from '@/lib/types';
import { LayoutGrid, ArrowDownToLine, DraftingCompass } from 'lucide-react';

interface RoofFeaturesProps {
    register: UseFormRegister<CalculatorInputs>;
}

export function RoofFeatures({ register }: RoofFeaturesProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <LayoutGrid className="h-5 w-5" />
                    Roof Features (Optional)
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Ridge Length
                        <span className="text-xs text-muted-foreground font-normal">(For Caps)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('ridgeLength', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">ft</div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Hip Length
                        <span className="text-xs text-muted-foreground font-normal">(For Caps)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('hipLength', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">ft</div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Valley Length
                        <span className="text-xs text-muted-foreground font-normal">(Open/Closed)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('valleyLength', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">ft</div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Eave Length
                        <span className="text-xs text-muted-foreground font-normal">(For Starter)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('eaveLength', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">ft</div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Rake Length
                        <span className="text-xs text-muted-foreground font-normal">(For Starter)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('rakeLength', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">ft</div>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                        Wall Flashing
                        <span className="text-xs text-muted-foreground font-normal">(Step)</span>
                    </Label>
                    <div className="relative">
                        <Input
                            type="number"
                            placeholder="0"
                            {...register('wallFlashingLength', { valueAsNumber: true })}
                        />
                        <div className="absolute right-3 top-2.5 text-muted-foreground text-sm">ft</div>
                    </div>
                </div>

            </CardContent>
        </Card>
    );
}
