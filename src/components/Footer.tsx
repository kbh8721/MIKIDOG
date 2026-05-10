import { MapPin, Phone, Instagram, Wallet } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-shelter-green/10 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-serif font-bold text-[24px] text-shelter-green mb-4">미키네 쉼터</h3>
            <p className="text-shelter-ink/60 leading-[1.6] max-w-sm text-[15px]">
              작은 발걸음이 모여 기적을 만드는 곳. <br />
              버림받은 상처를 넘어 새로운 내일을 향해 아이들과 함께 걷고 있습니다.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-shelter-green mb-4 text-[14px] uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4 text-[14px] text-shelter-ink/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-shelter-clay shrink-0 mt-0.5" />
                <span className="leading-[1.5]">경기도 파주시 어딘가 <br /> (아이들의 안전을 위해 상세 주소는 봉사 확정자에 한해 안내드립니다)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-shelter-clay" />
                <span>02-1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-shelter-clay" />
                <a href="#" className="hover:text-shelter-green transition-colors">@miki_shelter</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-shelter-green mb-4 text-[14px] uppercase tracking-widest">Support & Donate</h4>
            <p className="text-[13px] text-shelter-ink/60 mb-3 leading-[1.5]">
              따뜻한 마음으로 아이들의 밥그릇을 채워주세요.
            </p>
            <div className="bg-[#F0EDE5] p-4 rounded-[16px]">
              <div className="flex items-center gap-2 text-[14px] font-bold text-shelter-green mb-1">
                <Wallet className="w-4 h-4" />
                <span>국민은행 123456-78-901234</span>
              </div>
              <p className="text-[12px] text-shelter-ink/50 pl-6">예금주: 미키네쉼터</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-shelter-green/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[13px] text-shelter-ink/40 font-medium">
          <p>© {new Date().getFullYear()} Miki's Shelter. All rights reserved.</p>
          <div className="flex gap-6 uppercase tracking-wider">
            <a href="#" className="hover:text-shelter-green transition-colors">이용약관</a>
            <a href="#" className="hover:text-shelter-green transition-colors">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
