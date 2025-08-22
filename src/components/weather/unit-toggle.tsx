'use client';

import React from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

type UnitToggleProps = {
  units: 'metric' | 'imperial';
  onToggle: (checked: boolean) => void;
};

const UnitToggle: React.FC<UnitToggleProps> = ({ units, onToggle }) => {
  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="unit-toggle" className={`font-bold transition-colors ${units === 'metric' ? 'text-cyan-400' : 'text-gray-400'}`}>
        °C
      </Label>
      <Switch
        id="unit-toggle"
        checked={units === 'imperial'}
        onCheckedChange={onToggle}
        className="data-[state=checked]:bg-orange-500 data-[state=unchecked]:bg-cyan-500"
      />
      <Label htmlFor="unit-toggle" className={`font-bold transition-colors ${units === 'imperial' ? 'text-orange-400' : 'text-gray-400'}`}>
        °F
      </Label>
    </div>
  );
};

export default UnitToggle;
