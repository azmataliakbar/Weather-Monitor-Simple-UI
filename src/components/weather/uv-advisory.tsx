'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Watch, Sun } from 'lucide-react';
import { getUvIndexAdvisoryAction } from '@/app/actions';
import Clock from './clock';

const UvAdvisory = () => {
  const [advisory, setAdvisory] = useState('Loading advisory...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdvisory = async () => {
      setLoading(true);
      try {
        // Simulate a UV index as the OpenWeather free tier doesn't provide it reliably.
        const simulatedUvIndex = Math.floor(Math.random() * 12);
        const result = await getUvIndexAdvisoryAction({ uvIndex: simulatedUvIndex });
        setAdvisory(result.advisory);
      } catch (error) {
        console.error('Failed to get UV advisory', error);
        setAdvisory('Could not load UV advisory at this time.');
      } finally {
        setLoading(false);
      }
    };

    fetchAdvisory();
  }, []);

  return (
    <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
      <CardHeader>
        <CardTitle className="text-purple-400 flex items-center gap-2"><Sun /> UV Index Advisory</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{loading ? 'Generating advice...' : advisory}</p>
        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1"><Watch size={14} /> <Clock simple /></p>
      </CardContent>
    </Card>
  );
};

export default UvAdvisory;
