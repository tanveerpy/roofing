import * as React from 'react';
import { UseFormRegister } from 'react-hook-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { CalculatorInputs } from '@/lib/types';
import { PITCH_OPTIONS } from '@/lib/constants';
import { Scaling } from 'lucide-react'; // Simulating a slope icon

interface PitchSelectorProps {
    register: UseFormRegister<CalculatorInputs>;
}

export function PitchSelector({ register }: PitchSelectorProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Scaling className="h-5 w-5" />
                    Roof Pitch
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-2">
                    <Label htmlFor="pitch">Select Pitch (Rise/Run)</Label>
                    <Select id="pitch" {...register('pitch')}>
                        {PITCH_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </Select>
                    <p className="text-sm text-muted-foreground">
                        Standard 6:12 pitch is common for residential homes.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
