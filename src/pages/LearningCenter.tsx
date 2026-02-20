import { useState } from 'react';
import { Book, CheckCircle2, PlayCircle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const lessons = [
  {
    id: 1,
    title: 'আরবি বর্ণমালা (Alphabet)',
    description: 'আরবি ভাষার ২৯টি বর্ণ এবং তাদের সঠিক উচ্চারণ শিখুন।',
    content: [
      { char: 'ا', name: 'আলিফ', sound: 'Alif' },
      { char: 'ب', name: 'বা', sound: 'Ba' },
      { char: 'ت', name: 'তা', sound: 'Ta' },
      { char: 'ث', name: 'সা', sound: 'Tha' },
      { char: 'ج', name: 'জীম', sound: 'Jeem' },
      { char: 'ح', name: 'হা', sound: 'Ha' },
      { char: 'خ', name: 'খা', sound: 'Kha' },
    ]
  },
  {
    id: 2,
    title: 'হরকত (Vowels)',
    description: 'যবর, যের এবং পেশ এর ব্যবহার ও উচ্চারণ বিধি।',
    content: []
  },
  {
    id: 3,
    title: 'মাদ্ এর নিয়ম',
    description: 'কখন এবং কতটুকু দীর্ঘ করে পড়তে হবে তা জানুন।',
    content: []
  }
];

export default function LearningCenter() {
  const [activeLesson, setActiveLesson] = useState(lessons[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-emerald-900 mb-2">শিক্ষা কেন্দ্র</h1>
        <p className="text-emerald-700/70">তাজবীদ এবং সঠিক উচ্চারণে কুরআন পড়ার গাইড</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setActiveLesson(lesson)}
              className={`w-full text-left p-4 rounded-2xl border transition-all ${
                activeLesson.id === lesson.id
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-200'
                  : 'bg-white border-emerald-100 text-emerald-900 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{lesson.title}</span>
                {activeLesson.id === lesson.id ? <ChevronRight size={18} /> : null}
              </div>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeLesson.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white border border-emerald-100 rounded-3xl p-8 shadow-sm"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                <Book size={24} />
              </div>
              <h2 className="text-3xl font-bold text-emerald-900">{activeLesson.title}</h2>
            </div>
            
            <p className="text-emerald-800/70 text-lg mb-10">{activeLesson.description}</p>

            {activeLesson.id === 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
                {activeLesson.content.map((item, i) => (
                  <div key={i} className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-center hover:bg-white hover:shadow-md transition-all group">
                    <p className="text-4xl font-serif text-emerald-900 mb-3 group-hover:scale-110 transition-transform">{item.char}</p>
                    <p className="text-sm font-bold text-emerald-700">{item.name}</p>
                    <p className="text-xs text-emerald-400">{item.sound}</p>
                  </div>
                ))}
              </div>
            )}

            {activeLesson.id !== 1 && (
              <div className="py-20 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-50 rounded-full text-emerald-600 mb-6">
                  <PlayCircle size={40} />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-2">এই পাঠটি শীঘ্রই আসছে</h3>
                <p className="text-emerald-600/60">আমরা এই মডিউলটি তৈরির কাজ করছি।</p>
              </div>
            )}

            <div className="mt-12 p-6 bg-emerald-900 rounded-2xl text-white flex items-center justify-between">
              <div>
                <h4 className="font-bold mb-1">আপনি কি এই পাঠটি শেষ করেছেন?</h4>
                <p className="text-emerald-200 text-sm">আপনার অগ্রগতি ট্র্যাক করতে চেক করুন।</p>
              </div>
              <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-full font-semibold transition-colors flex items-center">
                <CheckCircle2 className="mr-2" size={18} /> সম্পন্ন
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
