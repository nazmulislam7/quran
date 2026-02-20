import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-emerald-900 mb-6 leading-tight"
            >
              সহজ পদ্ধতিতে <span className="text-emerald-600">কুরআন শিক্ষা</span> করুন
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-emerald-800/80 mb-10"
            >
              আমাদের আধুনিক প্ল্যাটফর্মে তাজবীদ সহ কুরআন পড়া শিখুন এবং এর অর্থ গভীরভাবে উপলব্ধি করুন।
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Link
                to="/surahs"
                className="px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200 flex items-center justify-center"
              >
                পড়া শুরু করুন <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/learn"
                className="px-8 py-4 bg-white text-emerald-700 border-2 border-emerald-100 rounded-full font-semibold text-lg hover:bg-emerald-50 transition-all flex items-center justify-center"
              >
                তাজবীদ শিখুন
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<BookOpen className="text-emerald-600" size={32} />}
              title="সম্পূর্ণ কুরআন"
              description="১১৪টি সূরার অর্থ ও উচ্চারণ সহ বিস্তারিত পড়ার সুবিধা।"
              link="/surahs"
            />
            <FeatureCard 
              icon={<GraduationCap className="text-emerald-600" size={32} />}
              title="তাজবীদ শিক্ষা"
              description="সঠিক উচ্চারণে কুরআন পড়ার জন্য ধাপে ধাপে তাজবীদ পাঠ।"
              link="/learn"
            />
            <FeatureCard 
              icon={<MessageCircle className="text-emerald-600" size={32} />}
              title="এআই টিউটর"
              description="আপনার যেকোনো প্রশ্নের উত্তর পেতে আমাদের এআই টিউটরের সাহায্য নিন।"
              link="/ai-tutor"
            />
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif italic mb-6">"তোমাদের মধ্যে সেই ব্যক্তিই সর্বোত্তম যে কুরআন শিক্ষা করে এবং অন্যকে শিক্ষা দেয়।"</h2>
          <p className="text-emerald-200">— সহীহ বুখারী (৫০২৭)</p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, link }: { icon: React.ReactNode, title: string, description: string, link: string }) {
  return (
    <Link to={link} className="group p-8 bg-emerald-50/50 rounded-3xl border border-emerald-100 hover:bg-white hover:shadow-xl hover:shadow-emerald-100 transition-all duration-300">
      <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-emerald-900 mb-3">{title}</h3>
      <p className="text-emerald-800/70 leading-relaxed mb-4">{description}</p>
      <div className="flex items-center text-emerald-600 font-semibold">
        আরও দেখুন <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
      </div>
    </Link>
  );
}
