import { useState } from "react";
import { format, addDays, startOfToday, isSameDay } from "date-fns";
import { ko } from "date-fns/locale";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, Clock, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { cn } from "../lib/utils";

const TIME_SLOTS = ["09:00", "11:00", "14:00", "16:00"];
const FULL_SLOTS = ["09:00", "14:00"]; // Mock full slots

export default function VolunteerBooking() {
  const today = startOfToday();
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isBooked, setIsBooked] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);

  const days = Array.from({ length: 7 }).map((_, i) => addDays(today, i + (weekOffset * 7)));

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return;
    setIsBooked(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-white rounded-[32px] border border-shelter-green/10 p-[32px] lg:p-[48px] shadow-[0_8px_30px_rgba(0,0,0,0.03)] overflow-hidden relative"
    >
      <AnimatePresence mode="wait">
        {isBooked ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="flex flex-col items-center justify-center text-center py-12"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-20 h-20 bg-shelter-green/10 rounded-full flex items-center justify-center mb-6"
            >
              <CheckCircle2 className="w-10 h-10 text-shelter-green" />
            </motion.div>
            <h3 className="text-[32px] font-serif text-shelter-green mb-4">예약이 완료되었습니다!</h3>
            <p className="text-shelter-ink/80 mb-8 max-w-sm leading-[1.6]">
              {format(selectedDate, "M월 d일 (EEEE)", { locale: ko })} {selectedTime}에 뵙겠습니다.<br/>
              아이들이 꼬리를 흔들며 기다리고 있을 거예요.
            </p>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsBooked(false)}
              className="px-8 py-3 bg-[#F0EDE5] hover:bg-[#E5E2D9] text-shelter-ink font-bold rounded-[16px] transition-colors"
            >
              다른 일정 확인하기
            </motion.button>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, position: "absolute" }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-24"
          >
            <div className="flex flex-col">
              <div className="mb-10">
                <span className="text-shelter-clay font-bold tracking-widest uppercase text-[12px] mb-2 block">Reservation</span>
                <h2 className="text-[32px] sm:text-[40px] font-serif text-shelter-green mb-4 leading-tight">봉사 일정 예약하기</h2>
                <p className="text-[16px] text-shelter-ink/80 leading-[1.6]">
                  원하는 날짜와 시간을 선택해주세요. 처음 오시는 분들도 환영합니다.
                </p>
              </div>

              <div className="flex-1 flex flex-col gap-6">
                <div className="flex justify-between items-center text-shelter-green">
                  <h3 className="font-serif text-[20px]">{format(days[0], "yyyy년 M월")}</h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setWeekOffset(prev => Math.max(0, prev - 1))}
                      disabled={weekOffset === 0}
                      className="p-1.5 rounded-full hover:bg-shelter-cream disabled:opacity-30 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 opacity-50" />
                    </button>
                    <button 
                      onClick={() => setWeekOffset(prev => prev + 1)}
                      className="p-1.5 rounded-full hover:bg-shelter-cream transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 opacity-50" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center flex-1">
                  {days.map((date, i) => {
                    const isSelected = isSameDay(date, selectedDate);
                    const isToday = isSameDay(date, today);
                    return (
                      <div key={i} className="flex flex-col items-center">
                        <div className="text-[12px] font-semibold opacity-50 pb-2">
                          {format(date, "EEE", { locale: ko }).toUpperCase()}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            setSelectedDate(date);
                            setSelectedTime(null);
                          }}
                          className={cn(
                            "w-[40px] h-[40px] rounded-full flex items-center justify-center transition-all text-[14px]",
                            isSelected 
                              ? "bg-shelter-clay text-white font-bold" 
                              : "hover:bg-shelter-cream",
                            isToday && !isSelected && "border border-shelter-clay text-shelter-clay"
                          )}
                        >
                          {format(date, "d")}
                        </motion.button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-col h-full">
              <div className="mb-8">
                <h3 className="font-serif text-[20px] text-shelter-green mb-6">시간 선택</h3>
                <div className="grid grid-cols-2 gap-[12px]">
                  {TIME_SLOTS.map((time) => {
                    const isFull = FULL_SLOTS.includes(time) && selectedDate.getDay() !== 0; // Just mock randomness
                    const isSelected = selectedTime === time;

                    return (
                      <motion.button
                        key={time}
                        whileHover={!isFull ? { scale: 1.02 } : {}}
                        whileTap={!isFull ? { scale: 0.98 } : {}}
                        disabled={isFull}
                        onClick={() => setSelectedTime(time)}
                        className={cn(
                          "py-4 rounded-[16px] text-[15px] font-bold transition-all flex items-center justify-center gap-2 border",
                          isFull 
                            ? "bg-[#F0EDE5] border-transparent text-shelter-ink/30 cursor-not-allowed" 
                            : isSelected
                              ? "border-shelter-clay bg-shelter-clay text-white"
                              : "border-shelter-green/10 hover:border-shelter-clay/50 text-shelter-ink/80 bg-white"
                        )}
                      >
                        {time}
                        {isFull && <span className="text-[11px] font-normal ml-1 opacity-80">(마감)</span>}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto pt-[24px] border-t border-dashed border-shelter-clay/30">
                <motion.button
                  whileHover={selectedDate && selectedTime ? { opacity: 0.9 } : {}}
                  whileTap={selectedDate && selectedTime ? { scale: 0.98 } : {}}
                  onClick={handleBooking}
                  disabled={!selectedDate || !selectedTime}
                  className="w-full bg-shelter-green text-white p-[16px] rounded-[16px] font-bold transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {selectedTime ? `${selectedTime} 봉사 신청 완료하기` : "시간을 선택해주세요"}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
