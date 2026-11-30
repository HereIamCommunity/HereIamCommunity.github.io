import Image from "next/image";
import SalonBookingForm from "@/components/SalonBookingForm";
import LightboxImage from "@/components/LightboxImage";

export const metadata = {
  title: "살롱 12월 프로그램 | 코이노니아",
  description: "접빈객 환대의 식탁, 산례재즈트리오 캐럴 연주회, 보드게임 나잇, 회고 모임, 오픈워십, 1주년 파티. 코이노니아 12월 살롱 프로그램 신청.",
};

const potluckDates = [
  {
    date: "12월 2일 (수)",
    title: "접빈객 : 배우고 어울리며 차리는 한 상",
    price: "마감",
    desc: "수운잡방 조리법으로 함께 만들고 나누는 종가 식탁.",
  },
  {
    date: "12월 9일 (수)",
    title: "접빈객 : 나와 지구를 돌보는 식탁",
    price: "마감",
    desc: "제철 채식 식재료로 차리는 환대의 식탁.",
  },
  {
    date: "12월 16일 (수)",
    title: "접빈객 : 추억을 나누는 연말의 식탁",
    price: "무료 · 8석",
    desc: "연말을 함께하는 마지막 종가 식탁.",
  },
];

const fridayDates = [
  {
    date: "12월 4일 (금)",
    title: "살래 재즈트리오 캐럴 연주회 🎷",
    badge: "라이브",
    price: "무료 입장",
    desc: "크리스마스를 앞두고 듣는 살래 재즈트리오의 캐럴 라이브. 에프터 파티 22:00–24:00.",
  },
  {
    date: "12월 11일 (금)",
    title: "보드게임 나잇 🎲",
    badge: "게임",
    price: "20,000원",
    desc: "다양한 보드게임으로 채우는 금요일 밤. 처음 오는 분도, 보드게임이 처음인 분도 환영!",
  },
  {
    date: "12월 18일 (금)",
    title: "2026년 회고 모임 ✍",
    badge: "리딩",
    price: "15,000원 (음료 포함)",
    desc: "지난온 한 해를 회고합니다. 기억하고 싶은 순간, 고마웠던 사람, 달라진 나의 모습을 돌아보아요.",
  },
];

const specialDates = [
  {
    date: "12월 7일 · 21일 (월) 20:00",
    title: "OPEN WORSHIP 🕯️",
    price: "무료",
    image: "/images/salon/open-worship-december.webp",
    desc: "크리스천 주인장들이 은밀하게 드리던 월요 예배. 신앙이 익숙한 사람도, 낯선 사람도 괜찮습니다. 부담 없이 찾아와 음악을 듣고 마음을 나누는 열린 자리.",
  },
  {
    date: "12월 26일 (토)",
    title: "코이노니아 1주년 파티 🎂",
    price: "무료",
    image: "/images/salon/anniversary-party.png",
    desc: "코이노니아의 첫 번째 생일! 지난 1년간 이곳을 채워준 사람들과 함께 축하하는 날. 이번 파티는 코이노니아의 식구들 '곁'과 함께 준비합니다.",
  },
];

export default function SalonPage() {
  return (
    <div className="pt-14 md:pt-16 bg-[#faf9f7]">

      {/* ── 히어로 ── */}
      <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden">
        <Image
          src="/images/salon/living-4.jpg"
          alt="코이노니아 살롱"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <div className="relative z-10 px-6 md:px-16 pb-12 max-w-6xl mx-auto w-full">
          <p className="text-[#ff6b35] text-xs tracking-[0.35em] uppercase mb-3 font-medium">Salon · 살롱</p>
          <h1 className="text-4xl md:text-6xl font-light text-white tracking-tight leading-none mb-3">
            코이노니아 살롱
          </h1>
          <p className="text-white/55 text-sm md:text-base max-w-md">
            경계 없이 열린 공간. 누구나 올 수 있는 모임의 자리.
          </p>
        </div>
      </section>

      {/* ── 12월 캘린더 ── */}
      <section id="calendar" className="py-12 px-6 md:px-16 bg-[#faf9f7] scroll-mt-16">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#ff6b35] text-xs tracking-[0.3em] uppercase mb-6 font-medium">December Calendar · 12월 일정</p>
          <div className="relative w-full rounded-2xl overflow-hidden shadow-sm">
            <LightboxImage
              src="/images/salon/calendar-december.png"
              alt="코이노니아 12월 살롱 캘린더"
              width={900}
              height={700}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* ── 수요 포틀럭 ── */}
      <section className="py-16 md:py-20 px-6 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-12">
            <div>
              <p className="text-[#296973] text-xs tracking-[0.3em] uppercase mb-3 font-medium">Wednesday Potluck</p>
              <h2 className="text-3xl md:text-4xl font-light text-[#372a14] mb-4">수요 포틀럭</h2>
              <p className="text-gray-600 leading-relaxed mb-2">
                안동의 오래된 손님맞이 문화인 &lsquo;접빈객&rsquo;을 통해 환대의 식탁을 경험합니다.
              </p>
              <p className="text-gray-400 text-sm mb-6">매주 수요일 19:00 시작 · 무료</p>
              <div className="grid grid-cols-2 gap-2">
                <LightboxImage
                  src="/images/salon/potluck-december.png"
                  alt="수요 포틀럭 12월 1"
                  width={200}
                  height={260}
                  className="w-full h-auto rounded-xl"
                />
                <LightboxImage
                  src="/images/salon/potluck-december-2.png"
                  alt="수요 포틀럭 12월 2"
                  width={200}
                  height={260}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
            <div className="space-y-4 pt-0 md:pt-12">
              {potluckDates.map((item) => (
                <div key={item.date} className="border-l-2 border-[#296973]/30 pl-5 py-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-[#296973] font-semibold tracking-wide">{item.date}</p>
                    <span className="text-xs text-gray-400">{item.price}</span>
                  </div>
                  <p className="font-medium text-[#372a14] text-sm mb-1">{item.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 bg-[#296973] text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#1e5059] transition-colors"
          >
            수요 포틀럭 신청 →
          </a>
        </div>
      </section>

      {/* ── 프라이데이나잇 ── */}
      <section className="py-16 md:py-20 px-6 md:px-16 bg-[#372a14] text-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-12">
            <div>
              <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-3 font-medium">Friday Night</p>
              <h2 className="text-3xl md:text-4xl font-light mb-4">프라이데이나잇</h2>
              <p className="text-white/60 leading-relaxed mb-2">
                한 주를 마무리하고 주말을 코이노니아에서 시작하는 금요일 밤.
              </p>
              <p className="text-white/40 text-sm mb-6">매주 금요일 20:00 시작</p>
              <div className="grid grid-cols-2 gap-2">
                <LightboxImage
                  src="/images/salon/friday-december.png"
                  alt="프라이데이나잇 12월 1"
                  width={200}
                  height={260}
                  className="w-full h-auto rounded-xl"
                />
                <LightboxImage
                  src="/images/salon/friday-december-2.png"
                  alt="프라이데이나잇 12월 2"
                  width={200}
                  height={260}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </div>
            <div className="space-y-5 pt-0 md:pt-12">
              {fridayDates.map((item) => (
                <div key={item.date} className="border-l-2 border-[#ff6b35]/40 pl-5 py-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs text-[#ff6b35] font-semibold tracking-wide">{item.date}</p>
                    {item.badge && (
                      <span className="text-[10px] bg-[#ff6b35]/20 text-[#ff6b35] px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    <span className="text-[10px] text-white/30 ml-auto">{item.price}</span>
                  </div>
                  <p className="font-medium text-white text-sm mb-1">{item.title}</p>
                  <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 bg-[#ff6b35] text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#e55a25] transition-colors"
          >
            프라이데이나잇 신청 →
          </a>
        </div>
      </section>

      {/* ── Someday Salons ── */}
      <section className="py-16 md:py-20 px-6 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#ff6b35] text-xs tracking-[0.3em] uppercase mb-3 font-medium">Someday Salons</p>
          <h2 className="text-3xl md:text-4xl font-light text-[#372a14] mb-2">그 외 스페셜</h2>
          <p className="text-gray-400 text-sm mb-10">월·토요일에 열리는 소규모 특별 모임</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {specialDates.map((item) => (
              <div key={item.date} className="bg-[#faf9f7] rounded-2xl overflow-hidden border border-gray-100">
                <LightboxImage
                  src={item.image}
                  alt={item.title}
                  width={1080}
                  height={1350}
                  className="w-full h-auto"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-[#ff6b35] font-semibold tracking-wide">{item.date}</p>
                    <span className="text-xs text-gray-400">{item.price}</span>
                  </div>
                  <p className="font-medium text-[#372a14] text-sm mb-1.5">{item.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 1월 운영 안내 ── */}
      <section className="py-8 px-6 md:px-16 bg-[#f0ece4]">
        <div className="max-w-5xl mx-auto flex items-start gap-4">
          <div className="w-0.5 self-stretch bg-[#296973]/30 rounded-full shrink-0" />
          <div>
            <p className="text-xs text-[#296973] font-semibold tracking-wide mb-1">1월 운영 안내</p>
            <p className="text-sm text-[#372a14]">12월 26일 이후 살롱 프로그램 없이 공간 대여만 운영합니다.</p>
            <a
              href="https://instagram.com/koinonia_andong"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#ff6b35] mt-0.5 inline-block"
            >
              DM으로 문의 → @koinonia_andong
            </a>
          </div>
        </div>
      </section>

      {/* ── 신청 폼 ── */}
      <section id="booking" className="py-16 md:py-20 px-6 md:px-16 bg-white scroll-mt-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <p className="text-[#ff6b35] text-xs tracking-[0.3em] uppercase mb-5 font-medium">How to Join · 참가 안내</p>
            <h2 className="text-2xl font-light text-[#372a14] mb-8">신청 방법</h2>
            <div className="space-y-5 text-sm">
              {[
                { step: "01", title: "프로그램 선택", desc: "참가하고 싶은 날짜와 프로그램을 고르세요." },
                { step: "02", title: "정보 입력", desc: "이름과 연락처를 입력하고 신청을 완료하세요." },
                { step: "03", title: "계좌이체", desc: "표시된 계좌로 참가비를 입금하세요." },
              ].map((s) => (
                <div key={s.step} className="flex gap-4">
                  <span className="text-[#ff6b35] font-bold text-xs pt-0.5 shrink-0">{s.step}</span>
                  <div>
                    <p className="font-medium text-[#372a14] mb-0.5">{s.title}</p>
                    <p className="text-gray-400 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200 space-y-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">계좌이체</p>
                <p className="text-sm font-semibold text-[#296973]">하나은행 5539-10-13844507</p>
                <p className="text-xs text-gray-400">예금주: 코이노니아</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">문의</p>
                <a
                  href="https://instagram.com/koinonia_andong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#ff6b35] font-medium"
                >
                  @koinonia_andong →
                </a>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-400 mb-3 tracking-wide">취소 · 환불 정책</p>
              <div className="space-y-2 text-xs text-gray-500 leading-relaxed">
                <p>• 프로그램 7일 전 취소 — 전액 환불</p>
                <p>• 3–6일 전 취소 — 50% 환불</p>
                <p>• 2일 이내 취소 — 환불 불가</p>
                <p>• 카드 결제 취소는 결제 취소로 처리되며, 카드사 정책에 따라 환급 기간이 다를 수 있습니다.</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <SalonBookingForm />
          </div>
        </div>
      </section>

    </div>
  );
}
