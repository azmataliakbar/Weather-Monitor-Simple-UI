'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Search,
  MapPin,
  Thermometer,
  Wind,
  Droplets,
  Cloud,
  Sun,
  Moon,
  Zap,
  Snowflake,
  Tornado,
  Eye,
  ShieldCheck,
  Watch,
  Globe,
  Bell,
  Smartphone,
  Cloudy,
  CloudRain,
  CloudSun,
} from 'lucide-react';

import type { CurrentWeather, Forecast } from '@/types/weather';
import { fetchWeatherAndForecast } from '@/lib/weather-api';
import Clock from '@/components/weather/clock';
import UnitToggle from '@/components/weather/unit-toggle';
import UvAdvisory from '@/components/weather/uv-advisory';
import { useToast } from '@/hooks/use-toast';

const quickCities = [
  ['Karachi', 'Lahore', 'Islamabad'],
  ['New York', 'London', 'Moscow'],
  ['Jeddah', 'Kuala Lumpur', 'Sydney'],
];

const getWeatherIcon = (iconCode: string) => {
  const size = 64;
  const iconMapping: { [key: string]: React.ReactNode } = {
    '01d': <Sun size={size} className="text-yellow-400" />,
    '01n': <Moon size={size} className="text-gray-300" />,
    '02d': <CloudSun size={size} className="text-yellow-400" />,
    '02n': <Cloud size={size} className="text-gray-400" />,
    '03d': <Cloud size={size} className="text-gray-400" />,
    '03n': <Cloud size={size} className="text-gray-400" />,
    '04d': <Cloudy size={size} className="text-gray-500" />,
    '04n': <Cloudy size={size} className="text-gray-500" />,
    '09d': <CloudRain size={size} className="text-blue-400" />,
    '09n': <CloudRain size={size} className="text-blue-400" />,
    '10d': <CloudRain size={size} className="text-blue-400" />,
    '10n': <CloudRain size={size} className="text-blue-400" />,
    '11d': <Zap size={size} className="text-yellow-500" />,
    '11n': <Zap size={size} className="text-yellow-500" />,
    '13d': <Snowflake size={size} className="text-white" />,
    '13n': <Snowflake size={size} className="text-white" />,
    '50d': <Cloudy size={size} className="text-gray-400" />,
    '50n': <Cloudy size={size} className="text-gray-400" />,
  };
  return iconMapping[iconCode] || <Cloud size={size} className="text-gray-400" />;
};

export function WeatherDashboard() {
  const [city, setCity] = useState('New York');
  const [inputCity, setInputCity] = useState('');
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const handleFetchWeather = useCallback(async (targetCity: string, targetUnits: 'metric' | 'imperial') => {
    setLoading(true);
    try {
      const { weather, forecast } = await fetchWeatherAndForecast(targetCity, targetUnits);
      setCurrentWeather(weather);
      setForecast(forecast);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch weather data. Please try again.",
      });
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    handleFetchWeather(city, units);
  }, [city, units, handleFetchWeather]);

  const handleSearch = () => {
    if (inputCity.trim()) {
      setCity(inputCity.trim());
      setInputCity('');
    }
  };

  const tempUnit = units === 'metric' ? '°C' : '°F';
  const windUnit = units === 'metric' ? 'm/s' : 'mph';

  const next12Hours = forecast?.list.slice(0, 4) || [];
  const tomorrowForecast = forecast?.list.filter(item => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return new Date(item.dt * 1000).getDate() === tomorrow.getDate();
  }).slice(0, 4) || [];

  return (
    <div className="w-full max-w-7xl mx-auto text-white">
      <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tighter text-cyan-300">WEATHER MONITOR</h1>
          <p className="text-lg text-yellow-300">Advanced Location-Based Alert System</p>
        </div>
        <div className="flex items-center gap-4">
          <Clock />
          <UnitToggle units={units} onToggle={() => setUnits(u => u === 'metric' ? 'imperial' : 'metric')} />
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="lg:col-span-2 bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
          <CardContent className="p-6 text-center">
            <div className="relative max-w-lg mx-auto mb-6">
              <Input
                type="text"
                value={inputCity}
                onChange={(e) => setInputCity(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Enter city name..."
                className="bg-transparent border-2 border-white/20 h-14 pl-6 pr-14 text-lg placeholder:text-gray-400 focus:border-cyan-400"
              />
              <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-cyan-500 hover:bg-cyan-400" onClick={handleSearch}>
                <Search className="h-6 w-6" />
              </Button>
            </div>
            <div className="flex flex-col items-center gap-3">
              <p className="font-semibold text-yellow-300">Quick Select</p>
              {quickCities.map((row, rowIndex) => (
                <div key={rowIndex} className="flex flex-wrap justify-center gap-3">
                  {row.map(qCity => (
                    <Button key={qCity} variant="outline" className="bg-white/10 border-white/20 hover:bg-cyan-500/50" onClick={() => setCity(qCity)}>
                      {qCity}
                    </Button>
                  ))}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {loading ? (
          <div className="lg:col-span-2 text-center py-20 text-2xl">Loading weather data...</div>
        ) : !currentWeather ? (
          <div className="lg:col-span-2 text-center py-20 text-2xl text-red-400">Could not load data for the selected city.</div>
        ) : (
          <>
            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
              <CardHeader>
                <CardTitle className="text-yellow-300">Current Weather</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <h2 className="text-3xl font-bold flex items-center gap-2">
                    <MapPin className="text-cyan-400" /> {currentWeather.name}
                  </h2>
                  <p className="text-7xl font-bold text-cyan-300 my-2">{Math.round(currentWeather.main.temp)}{tempUnit}</p>
                  <p className="text-xl capitalize">{currentWeather.weather[0].description}</p>
                </div>
                <div className="flex flex-col items-center gap-2">
                  {getWeatherIcon(currentWeather.weather[0].icon)}
                  <div className="grid grid-cols-3 gap-x-4 text-center">
                    <div className="flex flex-col items-center">
                        <Thermometer className="text-red-400" />
                        <span>{Math.round(currentWeather.main.feels_like)}{tempUnit}</span>
                        <span className="text-xs text-gray-400">Feels Like</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <Droplets className="text-blue-400" />
                        <span>{currentWeather.main.humidity}%</span>
                        <span className="text-xs text-gray-400">Humidity</span>
                    </div>
                    <div className="flex flex-col items-center">
                        <Wind className="text-gray-300" />
                        <span>{currentWeather.wind.speed.toFixed(2)} {windUnit}</span>
                        <span className="text-xs text-gray-400">Wind</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
              <CardHeader>
                <CardTitle className="text-yellow-300">Next 12 Hours</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {next12Hours.map((item, index) => (
                  <div key={index} className="flex flex-col items-center p-2 rounded-lg bg-white/5">
                    <p className="font-semibold">{new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    {getWeatherIcon(item.weather[0].icon)}
                    <p className="text-lg font-bold">{Math.round(item.main.temp)}{tempUnit}</p>
                    <p className="text-xs capitalize">{item.weather[0].description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
                <CardHeader>
                    <CardTitle className="text-yellow-300">Tomorrow&apos;s Weather</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {tomorrowForecast.length > 0 ? tomorrowForecast.map((item, index) => (
                        <div key={index} className="flex flex-col items-center p-2 rounded-lg bg-white/5">
                            <p className="font-semibold">{new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                            {getWeatherIcon(item.weather[0].icon)}
                            <p className="text-lg font-bold">{Math.round(item.main.temp)}{tempUnit}</p>
                        </div>
                    )) : <p>Forecast not available.</p>}
                </CardContent>
            </Card>
            
            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
              <CardHeader><CardTitle className="text-yellow-300">Monitoring System</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                      {label: "Rain", icon: <CloudRain className="text-blue-400"/>, color: "bg-blue-500"},
                      {label: "Snow", icon: <Snowflake className="text-white"/>, color: "bg-white"},
                      {label: "High Wind", icon: <Tornado className="text-red-500"/>, color: "bg-red-500"},
                      {label: "Storm", icon: <Zap className="text-yellow-500"/>, color: "bg-yellow-500"},
                      {label: "UV Vision", icon: <Eye className="text-purple-400"/>, color: "bg-purple-400"},
                  ].map(item => (
                      <div key={item.label} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                          <div className={`w-4 h-4 rounded-full animate-pulse-slow ${item.color}`}></div>
                          {item.icon}
                          <span className="font-semibold">{item.label}</span>
                      </div>
                  ))}
              </CardContent>
            </Card>

            <UvAdvisory />

            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
                <CardHeader>
                    <CardTitle className="text-green-400 flex items-center gap-2"><ShieldCheck /> Normal Weather Conditions</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>All weather parameters are within safe ranges. Enjoy your day!</p>
                    <p className="text-xs text-gray-400 mt-2 flex items-center gap-1"><Watch size={14} /> <Clock simple /></p>
                </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
              <CardHeader>
                <CardTitle className="text-yellow-300">System Status</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-green-400 font-bold">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse-slow"></div> Online
                </div>
                <p>Monitoring {currentWeather.weather.length} active weather condition(s).</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border-white/10 shadow-xl transform transition-all hover:scale-[1.02] hover:bg-white/10">
              <CardHeader>
                <CardTitle className="text-yellow-300">Intelligent Weather Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                  <p className="text-sm mb-4">Powered by advanced algorithms and real-time data processing. Stay ahead of weather changes with predictive alerts and location-based monitoring.</p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2"><Globe size={18} className="text-cyan-400" /> Global Coverage</div>
                      <div className="flex items-center gap-2"><Zap size={18} className="text-cyan-400" /> Real-time Updates</div>
                      <div className="flex items-center gap-2"><Bell size={18} className="text-cyan-400" /> Smart Alerts</div>
                      <div className="flex items-center gap-2"><Smartphone size={18} className="text-cyan-400" /> Mobile Optimized</div>
                  </div>
              </CardContent>
            </Card>
          </>
        )}

      </main>

      <footer className="mt-12 text-center text-sm text-gray-400">
        <p>Designed By: Azmat Ali</p>
      </footer>
    </div>
  );
}
