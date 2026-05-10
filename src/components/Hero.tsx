import { motion } from "motion/react";
import { ArrowDown, Heart } from "lucide-react";

export default function Hero() {
  const scrollToNext = () => {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2669&auto=format&fit=crop" 
          alt="Dogs running happily outdoors" 
          className="w-full h-full object-cover object-center mix-blend-multiply opacity-20"
        />
        <div className="absolute inset-0 bg-shelter-cream/60"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="bg-shelter-clay text-white rounded-[20px] px-4 py-1.5 flex items-center gap-2 border border-shelter-clay/10 shadow-sm">
            <Heart className="w-4 h-4 text-white" fill="currentColor" />
            <span className="text-[11px] font-bold tracking-wide">오늘도 12마리의 아이들이 가족을 기다려요</span>
          </div>
        </motion.div>

        <motion.h1 
          className="text-[48px] sm:text-[64px] font-serif text-shelter-green leading-[1.2] mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          따뜻한 온기를 나누는<br className="hidden sm:block" /> 특별한 하루를 준비하세요
        </motion.h1>

        <motion.p 
          className="text-[18px] text-shelter-ink leading-[1.6] opacity-80 max-w-[500px] mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          유기견들에게 가장 필요한 것은 사료 한 그릇보다 당신의 다정한 눈맞춤입니다. 오늘, 미키네에서 잊지 못할 교감을 시작해보세요.
        </motion.p>
        
        <motion.button
          onClick={scrollToNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          whileHover={{ y: 5 }}
          className="flex flex-col items-center gap-2 text-shelter-green hover:opacity-80 transition-opacity mt-8"
        >
          <span className="text-sm font-bold tracking-widest uppercase">둘러보기</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </motion.button>
      </div>
    </div>
  );
}
