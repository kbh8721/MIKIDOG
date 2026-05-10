import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function Navbar({ isScrolled }: { isScrolled: boolean }) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header 
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-in-out h-[80px] flex items-center",
        isScrolled ? "bg-shelter-cream/90 backdrop-blur-md border-b border-shelter-green/10" : "bg-transparent border-b border-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="w-full px-10 flex items-center justify-between">
        <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 group">
          <span className="font-sans text-[24px] font-bold text-shelter-green tracking-tight group-hover:opacity-80 transition-opacity flex items-center gap-2">
            미키네 쉼터
          </span>
        </button>
        <nav className="hidden md:flex items-center gap-8 text-[14px] uppercase tracking-widest font-semibold text-shelter-green opacity-80">
          <button onClick={() => scrollTo("gallery")} className="hover:opacity-100 font-sans transition-opacity">우리의 이야기</button>
          <button onClick={() => scrollTo("gallery")} className="hover:opacity-100 font-sans transition-opacity">가족 찾기</button>
          <button onClick={() => scrollTo("booking")} className="hover:opacity-100 font-sans transition-opacity">봉사 신청</button>
          <button onClick={() => scrollTo("booking")} className="hover:opacity-100 font-sans transition-opacity">후원하기</button>
        </nav>
        <button 
          onClick={() => scrollTo("booking")}
          className="bg-shelter-green text-white px-5 py-2.5 rounded-[16px] font-bold shadow-sm hover:opacity-90 transition-opacity hidden md:block text-[14px]"
        >
          참여하기
        </button>
      </div>
    </motion.header>
  );
}
