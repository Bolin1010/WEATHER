import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CitySelector } from './components/CitySelector';
import { WeatherCard } from './components/WeatherCard';
import { OutfitSection } from './components/OutfitSection';
import { fetchDetailedWeather } from './services/weatherService';
import { getOutfitSuggestion } from './services/geminiService';
import { City, WeatherData } from './types';
import { CITIES, MOCK_IMAGE_URL } from './constants';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<City>(CITIES[0]); // Default to Taipei
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  
  const [outfitSuggestion, setOutfitSuggestion] = useState<string | null>(null);
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);

  // Fetch weather when city changes
  useEffect(() => {
    const loadWeather = async () => {
      setLoadingWeather(true);
      setOutfitSuggestion(null); // Reset suggestion on city change
      try {
        const data = await fetchDetailedWeather(selectedCity.lat, selectedCity.lng);
        setWeather(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingWeather(false);
      }
    };
    loadWeather();
  }, [selectedCity]);

  // Handler for AI Outfit Button
  const handleGetOutfit = async () => {
    if (!weather) return;
    
    setLoadingSuggestion(true);
    try {
      const suggestion = await getOutfitSuggestion(selectedCity, weather);
      setOutfitSuggestion(suggestion);
    } catch (err) {
      console.error(err);
      setOutfitSuggestion("Sorry, something went wrong fetching the suggestion.");
    } finally {
      setLoadingSuggestion(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-[#0f0f11] text-white selection:bg-orange-500/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         {/* Warm Glow Top */}
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] mix-blend-screen opacity-60"></div>
        {/* Amber Glow Right */}
        <div className="absolute top-[20%] -right-[10%] w-[400px] h-[400px] bg-amber-700/10 rounded-full blur-[100px] mix-blend-screen opacity-50"></div>
        {/* Cool Deep Glow Bottom */}
        <div className="absolute -bottom-[10%] left-0 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] mix-blend-screen opacity-40"></div>
      </div>

      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col pb-32 pt-8">
        
        <Header />

        <main className="flex-1 flex flex-col items-center w-full px-6">
          
          <CitySelector 
            selectedCity={selectedCity} 
            onSelectCity={setSelectedCity} 
          />

          {loadingWeather ? (
            <div className="flex-1 flex items-center justify-center min-h-[400px]">
              <Loader2 className="w-8 h-8 text-orange-400 animate-spin" />
            </div>
          ) : weather ? (
            <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
              <WeatherCard weather={weather} city={selectedCity.name} />
              
              {/* City Landscape Picture Section */}
              <div className="w-full mt-10 mb-4">
                <div className="w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                  <img 
                    src={MOCK_IMAGE_URL} 
                    alt={`${selectedCity.name} Landscape`} 
                    className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                     <div className="flex items-center gap-2 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                        <p className="text-white/70 text-xs font-semibold tracking-widest uppercase">{selectedCity.country}</p>
                     </div>
                     <p className="text-white font-medium text-xl tracking-wide">{selectedCity.name}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500 font-light">
              Unable to retrieve weather data.
            </div>
          )}

        </main>

        <OutfitSection 
          suggestion={outfitSuggestion} 
          loading={loadingSuggestion}
          onGetSuggestion={handleGetOutfit}
        />
      </div>
    </div>
  );
};

export default App;