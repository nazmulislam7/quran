import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Loader2, Play, Pause } from 'lucide-react';

interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean;
}

interface SurahDetail {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: Ayah[];
}

export default function SurahDetail() {
  const { id } = useParams();
  const [surah, setSurah] = useState<SurahDetail | null>(null);
  const [translation, setTranslation] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch Arabic text
        const arabicRes = await fetch(`https://api.alquran.cloud/v1/surah/${id}`);
        const arabicData = await arabicRes.json();
        
        // Fetch Bengali translation (bn.bengali)
        const transRes = await fetch(`https://api.alquran.cloud/v1/surah/${id}/bn.bengali`);
        const transData = await transRes.json();
        
        setSurah(arabicData.data);
        setTranslation(transData.data.ayahs);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
    
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, [id]);

  const playAudio = (ayahNumber: number) => {
    if (playingAyah === ayahNumber) {
      audio?.pause();
      setPlayingAyah(null);
      return;
    }

    if (audio) {
      audio.pause();
    }

    const newAudio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayahNumber}.mp3`);
    newAudio.play();
    setAudio(newAudio);
    setPlayingAyah(ayahNumber);

    newAudio.onended = () => {
      setPlayingAyah(null);
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-emerald-600" size={48} />
      </div>
    );
  }

  if (!surah) return null;

  return (
    <div className="min-h-screen bg-[#fdfcf8]">
      {/* Header */}
      <div className="bg-emerald-900 text-white py-12 px-4 shadow-inner">
        <div className="max-w-5xl mx-auto">
          <Link to="/surahs" className="inline-flex items-center text-emerald-200 hover:text-white mb-8 transition-colors">
            <ChevronLeft size={20} /> ফিরে যান
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold mb-2">{surah.englishName}</h1>
              <p className="text-emerald-200 text-lg">{surah.englishNameTranslation} • {surah.numberOfAyahs} আয়াত</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-5xl font-serif mb-2">{surah.name}</p>
              <span className="bg-emerald-800/50 px-4 py-1 rounded-full text-sm border border-emerald-700">
                {surah.revelationType === 'Meccan' ? 'মক্কী সূরা' : 'মাদানী সূরা'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bismillah */}
      {surah.number !== 1 && surah.number !== 9 && (
        <div className="py-12 text-center">
          <p className="text-4xl font-serif text-emerald-900">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
          <p className="text-emerald-600/70 mt-4">পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি</p>
        </div>
      )}

      {/* Ayahs */}
      <div className="max-w-5xl mx-auto px-4 pb-24">
        <div className="space-y-8">
          {surah.ayahs.map((ayah, index) => (
            <div key={ayah.number} className="bg-white p-8 rounded-3xl border border-emerald-50 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700 font-bold text-sm">
                    {ayah.numberInSurah}
                  </div>
                  <button 
                    onClick={() => playAudio(ayah.number)}
                    className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition-colors shadow-sm"
                  >
                    {playingAyah === ayah.number ? <Pause size={18} /> : <Play size={18} className="ml-1" />}
                  </button>
                </div>
                <div className="text-right flex-grow">
                  <p className="text-3xl font-serif leading-loose text-emerald-950 arabic-text">
                    {ayah.text}
                  </p>
                </div>
              </div>
              <div className="border-t border-emerald-50 pt-6">
                <p className="text-lg text-emerald-900 leading-relaxed">
                  {translation[index]?.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
