import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { dogs, type Dog } from "../data/mock";
import { X, Heart, PawPrint } from "lucide-react";

export default function DogGallery() {
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="font-serif text-[32px] sm:text-[40px] text-shelter-green mb-4 leading-tight">가족을 기다리는 아이들</h2>
        <p className="text-[16px] text-shelter-ink opacity-80 max-w-[500px] mx-auto leading-[1.6]">
          조금 서툴 수 있지만, 사랑받을 준비는 누구보다 완벽하게 되어 있답니다.
          아이들의 이야기를 들어보세요.
        </p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]"
      >
        {dogs.map((dog) => (
          <motion.div 
            key={dog.id} 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            onClick={() => setSelectedDog(dog)}
            className="group cursor-pointer rounded-[24px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-[rgba(229,152,102,0.1)] p-[24px] flex flex-col gap-[16px] transition-all relative"
          >
            <div className="relative w-full h-[180px] bg-[#F0EDE5] rounded-[16px] overflow-hidden">
              <img 
                src={dog.imageUrl} 
                alt={dog.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-[12px] right-[12px] bg-shelter-clay text-white px-[12px] py-[4px] rounded-[20px] text-[11px] font-bold z-10">
                입양가능
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-[22px] font-serif text-shelter-green">{dog.name}</h3>
                <span className="text-[14px] text-shelter-clay">{dog.age}</span>
              </div>
              <p className="text-[14px] text-[#666666] leading-[1.5]">{dog.breed}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedDog && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDog(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ opacity: 0, y: "100%", scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: "100%", scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 w-full md:max-w-2xl bg-white rounded-t-[32px] md:rounded-[32px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-shelter-green/10"
            >
              <div className="h-64 sm:h-80 relative shrink-0">
                <img src={selectedDog.imageUrl} alt={selectedDog.name} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setSelectedDog(null)}
                  className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-[32px] overflow-y-auto no-scrollbar">
                <div className="flex justify-between items-end mb-6">
                  <div>
                    <h2 className="text-[32px] font-serif text-shelter-green mb-2">{selectedDog.name}</h2>
                    <p className="text-shelter-ink/60 font-medium flex items-center gap-1.5 text-[14px]">
                      <PawPrint className="w-4 h-4" /> {selectedDog.breed}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[14px] font-bold text-shelter-clay bg-shelter-clay/10 px-4 py-2 rounded-[20px] inline-block">
                      {selectedDog.age}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedDog.tags.map(tag => (
                    <span key={tag} className="text-[12px] font-bold bg-[#F0EDE5] text-shelter-ink/80 px-3 py-1.5 rounded-[20px]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-6 text-[14px] text-[#666666] leading-[1.6]">
                  <section>
                    <h4 className="text-[12px] font-bold text-shelter-green mb-2 uppercase tracking-wide">성격</h4>
                    <p>{selectedDog.personality}</p>
                  </section>
                  
                  <section>
                    <h4 className="text-[12px] font-bold text-shelter-green mb-2 uppercase tracking-wide">비하인드 스토리</h4>
                    <p className="bg-[#F0EDE5]/50 p-4 rounded-[16px] border border-shelter-clay/10 text-shelter-ink/90">
                      {selectedDog.story}
                    </p>
                  </section>

                  <section>
                    <h4 className="text-[12px] font-bold text-shelter-green mb-2 uppercase tracking-wide">가장 좋아하는 것</h4>
                    <p className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-shelter-clay" fill="currentColor" />
                      {selectedDog.favorite}
                    </p>
                  </section>
                </div>
                
                <div className="mt-[32px] flex gap-4">
                  <button 
                    onClick={() => {
                      setSelectedDog(null);
                      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full bg-shelter-green hover:opacity-90 text-white p-[16px] rounded-[16px] font-bold transition-opacity"
                  >
                    이 아이와 산책하기
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
