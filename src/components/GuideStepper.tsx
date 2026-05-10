import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ClipboardList, HandHeart, MessageCircle } from "lucide-react";
import { cn } from "../lib/utils";

const STEPS = [
  {
    id: 1,
    title: "신청서 작성",
    icon: ClipboardList,
    description: "홈페이지에서 원하시는 날짜와 시간을 선택해 간략한 신청서를 작성해주세요. 초보자도 환영합니다!"
  },
  {
    id: 2,
    title: "사전 안내 문자",
    icon: MessageCircle,
    description: "방문 전날, 준비물과 오시는 길, 주의사항이 적힌 안내 문자를 보내드립니다."
  },
  {
    id: 3,
    title: "쉼터 방문 및 교감",
    icon: HandHeart,
    description: "도착 후 매니저의 간단한 오리엔테이션을 듣고, 배정된 아이들과 산책이나 놀이 시간을 가집니다."
  }
];

export default function GuideStepper() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center mb-16">
        <h2 className="font-serif text-[32px] sm:text-[40px] text-shelter-green mb-4 leading-tight">봉사, 처음이신가요?</h2>
        <p className="text-[16px] text-shelter-ink/80 max-w-[500px] mx-auto leading-[1.6]">
          두려워하지 마세요. 특별한 기술이나 대단한 각오가 없어도 괜찮습니다.
          그저 아이들과 눈을 맞추고 다정하게 이름을 불러주는 것만으로도 충분합니다.
        </p>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
        <div className="flex flex-col gap-[16px] flex-1">
          {STEPS.map((step) => {
            const isActive = step.id === activeStep;
            const isPast = step.id < activeStep;

            return (
              <div 
                key={step.id}
                className={cn(
                  "flex gap-[12px] align-start cursor-pointer transition-opacity",
                  !isActive && !isPast && "opacity-50 hover:opacity-80",
                  isPast && "opacity-70"
                )}
                onClick={() => setActiveStep(step.id)}
              >
                <div className={cn(
                  "w-[24px] h-[24px] rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 mt-[2px] transition-colors",
                  isActive || isPast ? "bg-shelter-green text-white" : "bg-[#F0EDE5] text-shelter-ink/40"
                )}>
                  {isPast ? <Check className="w-[14px] h-[14px]" /> : step.id}
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[15px] font-bold text-shelter-green">
                    {step.title}
                  </span>
                  
                  <div className="md:hidden">
                    <AnimatePresence>
                      {isActive && (
                        <motion.p 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-[14px] text-shelter-ink/70 leading-[1.5] mt-1"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden md:flex flex-1 bg-white rounded-[24px] p-[32px] border border-shelter-green/10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeStep}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="text-[16px] text-shelter-ink/80 leading-[1.6]"
            >
              <div className="font-bold text-shelter-green mb-3 flex items-center gap-2">
                <span className="bg-shelter-clay text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                  {STEPS.find(s => s.id === activeStep)?.id}
                </span>
                {STEPS.find(s => s.id === activeStep)?.title}
              </div>
              {STEPS.find(s => s.id === activeStep)?.description}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
