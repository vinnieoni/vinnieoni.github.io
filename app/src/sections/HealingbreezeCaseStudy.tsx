import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowDown, ExternalLink, MessagesSquare, Handshake, ClipboardList, ChartNoAxesColumn } from 'lucide-react';

const geoStages = [
  {
    icon: Handshake,
    title: '현지 파트너 발굴',
    description: '중국 GEO 전문 업체를 직접 발굴하고, 지역별 타깃 설정과 콘텐츠 발행 범위를 검토했습니다.',
    status: '완료',
  },
  {
    icon: ClipboardList,
    title: '키워드·질문 설계',
    description: '핵심 키워드에서 지역과 고객 고민을 반영한 실제 질문으로 확장하는 방식을 검토했습니다.',
    status: '검토 완료',
  },
  {
    icon: ChartNoAxesColumn,
    title: '기준선 측정 및 추적',
    description: '같은 질문으로 실행 전후 답변을 비교해 브랜드 언급, 추천 맥락, 인용 출처를 기록할 계획입니다.',
    status: '예정',
  },
];

const challenges = [
  {
    title: 'PLATFORM',
    description: '플랫폼별 콘텐츠 소비 방식의 차이',
  },
  {
    title: 'LOCALIZATION',
    description: '시장별 메시지와 콘텐츠 문법의 차이',
  },
  {
    title: 'PERFORMANCE',
    description: '콘텐츠 반응과 실제 마케팅 성과 연결의 어려움',
  },
];

const channelFlow = ['ZERO', 'TEST', 'LEARN', 'GROW'];

const contentChannelSystem = [
  { title: 'BRAND ACCOUNT', label: 'Official Brand Communication' },
  { title: 'EXPERT IP', label: 'Professional / Doctor Content' },
  { title: 'PEOPLE IP', label: 'Founder / Employee Personality Content' },
  { title: 'CREATOR', label: 'Collaboration Content' },
  { title: 'TREND', label: 'Culture / Real-time Trend Content' },
  { title: 'TESTING', label: 'New Account / Format Testing' },
];

const operatingFlow = ['INSIGHT', 'STRATEGY', 'LOCALIZED EXECUTION', 'DISTRIBUTION', 'ANALYSIS'];

const concernKeywords = [
  { keyword: '여드름 #痘痘', value: 50.8, display: '50.8억' },
  { keyword: '모공 거칠음 #毛孔粗大', value: 20.1, display: '20.1억' },
  { keyword: '물광 피부 #水光肌', value: 14.3, display: '14.3억' },
  { keyword: '모공 청소 #毛孔清洁', value: 8.9, display: '8.9억' },
  { keyword: '여드름 흉터 #痘坑', value: 7.9, display: '7.9억' },
  { keyword: '모공 #毛孔', value: 7.8, display: '7.8억' },
  { keyword: '흉터 복원 #痘坑修复', value: 2.9, display: '2.9억' },
];

const procedureKeywords = [
  { keyword: '황금마이크로니들 RF #黄金微针射频', display: '1.7억' },
  { keyword: '울쎄라 #美版超声刀', display: '42.8만' },
];

const analyticsModules = [
  'Reservation & Conversion',
  'Channel & Owner',
  'Influencer Funnel',
  'Content Performance',
  'Mega Influencer ROI',
  'Experience Group',
  'Viral Posting',
  'Revenue Attribution',
];

// Attribution begins at VISIT: payments are matched to a visit, never to an
// inquiry or a reservation. The phase labels mark where that hand-off happens.
const measurementFlow = [
  { step: 'CONTENT / CHANNEL', phase: 'MARKETING / CUSTOMER JOURNEY' },
  { step: 'INQUIRY' },
  { step: 'RESERVATION' },
  { step: 'VISIT', phase: 'REVENUE ATTRIBUTION' },
  { step: 'PAYMENT' },
  { step: 'REVENUE' },
];

const ATTRIBUTION_FROM = 3; // index of VISIT — the attribution anchor

const attributionMetrics = [
  { value: '1,845', label: 'MATURE VISIT CUSTOMERS' },
  { value: '48.3%', label: 'VISIT → PAID' },
  { value: '₩1.90B', label: 'ATTRIBUTED REVENUE' },
];

const attributionCapabilities = [
  '30-DAY ATTRIBUTION',
  'COHORT ANALYSIS',
  'REVENUE RECONCILIATION',
  'PII-SAFE DESIGN',
];

function SectionHeader({
  num,
  title,
  caption,
  light = false,
}: {
  num: string;
  title: string;
  caption: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 lg:mb-16">
      <div className="flex items-baseline gap-4 mb-6">
        <span className="text-caption tracking-[0.2em] text-portfolio-grey">{num}</span>
        <span className="text-caption text-portfolio-grey tracking-[0.2em]">{caption}</span>
      </div>
      <h2
        className={`text-display leading-[1.1] whitespace-pre-line ${
          light ? 'text-white' : 'text-portfolio-black'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

function EvidenceImage({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="min-w-0">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={caption + ' 이미지 열기'}
        className="block rounded-lg border border-slate-200 bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        <img src={src} alt={alt} className="mx-auto block h-28 w-full rounded-lg object-contain sm:h-36" loading="lazy" />
      </a>
      <figcaption className="mt-2 text-xs leading-relaxed text-slate-600">{caption}</figcaption>
    </figure>
  );
}

export function HealingbreezeCaseStudy() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleBack = () => {
    window.location.hash = '';
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-portfolio-bg">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 py-6 glass">
        <div className="section-padding">
          <nav className="flex items-center justify-between">
            <button
              onClick={handleBack}
              className="group flex items-center gap-2 text-sm font-medium text-portfolio-black hover:text-portfolio-grey transition-colors"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span>프로젝트로 돌아가기</span>
            </button>
            <div className="flex flex-wrap justify-end gap-x-4 gap-y-1">
              <a href="#gu-results" onClick={(event) => {
                event.preventDefault();
                document.getElementById('gu-results')?.scrollIntoView();
              }} className="text-sm font-semibold text-portfolio-black hover:underline">
                채널 운영 성과
              </a>
              <a href="#gu-geo" onClick={(event) => {
                event.preventDefault();
                document.getElementById('gu-geo')?.scrollIntoView();
              }} className="text-sm font-semibold text-portfolio-black hover:underline">
                중국 AI 검색
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="min-h-[80vh] flex items-center pt-24 pb-16 bg-portfolio-black text-white">
        <div className="section-padding w-full">
          <div className="container-wide">
            <div
              className={`mb-8 transition-all duration-600 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <span className="text-caption text-portfolio-grey tracking-[0.3em]">
                MAIN CASE STUDY — CROSS-BORDER DIGITAL MARKETING & GROWTH
              </span>
            </div>

            <h1
              className={`text-caption text-portfolio-grey tracking-[0.2em] mb-4 transition-all duration-600 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              HEALINGBREEZE / GU
            </h1>

            <p
              className={`text-display text-white leading-[1.1] mb-8 transition-all duration-800 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              Building a Cross-border
              <br />
              Digital Growth System
            </p>

            <p
              className={`text-body-large text-portfolio-grey max-w-2xl leading-relaxed mb-12 transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '0.6s' }}
            >
              한국 메디컬 뷰티 브랜드의 중국 디지털 시장 진입을 위해 신규 채널 구축부터 콘텐츠 전략,
              플랫폼 운영, 성과 분석까지 연결하는 Cross-border Marketing System을 구축했습니다.
            </p>

            {/* Meta */}
            <div
              className={`grid sm:grid-cols-3 gap-8 pt-8 border-t border-white/20 transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: '0.8s' }}
            >
              <div>
                <span className="text-caption text-portfolio-grey tracking-[0.15em] block mb-2">PERIOD</span>
                <p className="text-body text-white font-medium">2026.05.18 – Present</p>
              </div>
              <div>
                <span className="text-caption text-portfolio-grey tracking-[0.15em] block mb-2">ROLE</span>
                <p className="text-body text-white font-medium">Cross-border Digital Marketing</p>
              </div>
              <div>
                <span className="text-caption text-portfolio-grey tracking-[0.15em] block mb-2">SCOPE</span>
                <p className="text-body text-white font-medium">
                  Douyin · Xiaohongshu · Content Strategy · Channel Growth · Performance · Data ·
                  Revenue Attribution
                </p>
              </div>
            </div>

            {/* Career Progression Strip */}
            <div
              className={`mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-caption tracking-[0.15em] text-portfolio-grey transition-all duration-700 ease-expo-out ${
                isLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '1s' }}
            >
              {['CHANNEL', 'CONTENT', 'GROWTH', 'PERFORMANCE', 'DATA', 'DECISION MAKING'].map((step, i, arr) => (
                <span key={step} className="flex items-center gap-3">
                  <span className="text-white">{step}</span>
                  {i < arr.length - 1 && <span>→</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="gu-results" aria-labelledby="gu-results-title" className="section-padding scroll-mt-24 bg-[#f6f7fa] py-12 sm:py-16">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2">
            <ArrowDown size={19} className="text-blue-700" aria-hidden="true" />
            <h2 id="gu-results-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">채널 운영 성과</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: '6 → 2,181', label: 'GU 더우인 인증 계정 팔로워', scope: '2026.06.08–07.06' },
              { value: '약 2만', label: 'GU 더우인 인증 계정 누적 좋아요', scope: '2026.07.06' },
              { value: '5,322', label: '샤오홍슈 11월 발행 4건 누적 조회', scope: '2026년 11월 발행분' },
              { value: '37건 · 29건', label: '중국 KOL 협업 담당 · 게시 완료', scope: '2026.08.04–12.11' },
            ].map(({ value, label, scope }) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <p className="whitespace-nowrap text-3xl font-semibold tabular-nums tracking-tight text-blue-700">{value}</p>
                <p className="mt-2 text-sm font-semibold">{label}</p>
                <p className="mt-1 text-xs text-slate-600">{scope}</p>
              </div>
            ))}
          </div>

          <div className="grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
            <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
              <h3 className="text-lg font-semibold">더우인 팔로워 증가</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">동일 인증 계정의 두 시점 비교. 운영 기간 중 인플루언서 공동 제작 콘텐츠를 함께 발행했습니다.</p>
              <div className="mb-5 mt-5 space-y-3">
                {[
                  { date: '06.08', count: 6 },
                  { date: '07.06', count: 2181 },
                ].map(({ date, count }) => (
                  <div key={date} className="grid grid-cols-[3rem_minmax(0,1fr)_3.8rem] items-center gap-3 text-sm">
                    <span className="font-medium text-slate-600">{date}</span>
                    <div className="h-3 overflow-hidden rounded-full bg-blue-50" aria-hidden="true">
                      <div className="h-full rounded-full bg-blue-700" style={{ width: (count / 2181) * 100 + '%' }} />
                    </div>
                    <span className="text-right font-semibold tabular-nums">{count.toLocaleString('en-US')}명</span>
                  </div>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <EvidenceImage src="/gu-evidence/douyin-june.jpg" alt="더우인 계정 6월 화면. 팔로워 6명, 누적 좋아요 11건." caption="6월 8일 주간 보고 캡처" />
                <EvidenceImage src="/gu-evidence/douyin-july.jpg" alt="동일 더우인 계정 7월 화면. 팔로워 2,181명, 누적 좋아요 약 2만 건." caption="7월 6일 주간 보고 캡처" />
              </div>
            </article>

            <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
              <h3 className="text-lg font-semibold">Dou+ 유료 프로모션</h3>
              <p className="mt-1 text-sm text-slate-600">2026.09.09 기준 · 단일 주문</p>
              <p className="mb-1 mt-4 text-3xl font-semibold tabular-nums tracking-tight text-blue-700">8,793회</p>
              <p className="mb-5 text-sm text-slate-600">재생 목표 7,500회 대비 17.2% 초과</p>
              <EvidenceImage src="/gu-evidence/douyin-promotion.jpg" alt="Dou+ 주문의 재생 8,793회와 목표 7,500회가 표시된 화면." caption="9월 16일 중화권 회의 캡처" />
            </article>
          </div>
        </div>
      </section>

      <section id="gu-geo" aria-labelledby="gu-geo-title" className="scroll-mt-28 bg-[#101b24] py-16 text-white lg:py-24">
        <div className="section-padding">
          <div className="container-wide">
            <header className="mb-8 flex flex-wrap items-start justify-between gap-5">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#9ce8d5]">GU · Generative Engine Optimization</p>
                <h2 id="gu-geo-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">중국 AI 검색 최적화</h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
                  중국 AI 검색에서 GU가 어떤 질문에 어떤 맥락으로 언급되는지 살펴보는 프로젝트입니다.
                  중국 GEO 담당으로 현지 파트너 발굴과 초기 실행 범위 검토를 맡았습니다.
                </p>
              </div>
              <span className="rounded-full bg-[#9ce8d5] px-4 py-2 text-sm font-bold text-[#101b24]">추진 결정 · 착수 준비</span>
            </header>

            <div className="mb-6 grid items-center gap-5 border border-white/15 bg-white/[0.06] p-5 sm:p-7 lg:grid-cols-[1fr_1.6fr]">
              <div className="flex items-center gap-4">
                <MessagesSquare size={30} className="shrink-0 text-[#9ce8d5]" aria-hidden="true" />
                <div>
                  <p className="text-sm text-slate-300">검토 대상 AI 검색 서비스</p>
                  <p className="mt-1 text-2xl font-semibold">Doubao <span lang="zh-CN">豆包</span></p>
                </div>
              </div>
              <div className="border-l-2 border-[#9ce8d5] pl-4">
                <p className="mb-2 text-xs font-semibold text-[#9ce8d5]">측정에 사용할 질문 예시</p>
                <p lang="zh-CN" className="text-lg font-medium">去首尔做皮肤管理，怎么选适合中国游客的机构？</p>
              </div>
            </div>

            <ol aria-label="중국 GEO 프로젝트 진행 단계" className="grid grid-cols-1 md:grid-cols-3">
              {geoStages.map(({ icon: Icon, title, description, status }) => (
                <li key={title} className="border border-white/15 p-5 sm:p-7">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <Icon size={22} className="text-[#9ce8d5]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-slate-300">{status}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-200">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="china-market-projects" className="py-24 lg:py-32 bg-portfolio-bg">
        <div className="section-padding">
          <div className="container-wide">
            <h2 id="china-market-projects" className="text-display text-portfolio-black leading-[1.1] mb-12">
              중국 시장 프로젝트
            </h2>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-portfolio-light-grey border border-portfolio-light-grey">
              <article className="bg-white p-6 lg:p-8">
                <h3 className="text-body-large font-semibold text-portfolio-black mb-3">
                  Genabelle 중국 시장 진단
                </h3>
                <p className="text-body text-portfolio-dark-grey leading-relaxed">
                  경쟁 브랜드, 채널별 가격, 고객 구매 경로를 분석하고 중국 시장 90일 실행안 수립에 참여했습니다.
                  팀이 실행안을 전달한 뒤 중국 현지 파트너가 이를 바탕으로 실행을 맡았습니다.
                </p>
              </article>
              <article className="bg-white p-6 lg:p-8">
                <h3 className="text-body-large font-semibold text-portfolio-black mb-3">
                  GU Clinic × ATEEZ 굿즈 캠페인
                </h3>
                <p className="text-body text-portfolio-dark-grey leading-relaxed">
                  중국 타깃 인플루언서 섭외와 촬영 일정 조율을 담당했습니다.
                  캠페인은 2026년 10월 19일 시작됐고, 중국 타깃 콘텐츠는 샤오홍슈와 더우인 등에 발행됐습니다.
                </p>
              </article>
              <article className="bg-white p-6 lg:p-8">
                <h3 className="text-body-large font-semibold text-portfolio-black mb-3">
                  ULTLINE 중국 인플루언서 협업
                </h3>
                <p className="text-body text-portfolio-dark-grey leading-relaxed">
                  현지 파트너와 함께 중국 크리에이터의 협업 및 방문 일정을 조율했고, 2026년 11월 19일 방문이 이루어졌습니다.
                  협업 당시 해당 크리에이터의 채널 규모는 샤오홍슈 483만 명, 더우인 213만 명이었습니다.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 01 BUSINESS CONTEXT & CHALLENGE */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader
              num="01"
              caption="BUSINESS CONTEXT & CHALLENGE"
              title={'FROM KOREA\nTO A NEW DIGITAL MARKET'}
            />
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-16">
              <p className="text-body-large text-portfolio-dark-grey leading-relaxed">
                국내 대표 메디컬 뷰티 플랫폼 '강남언니'를 운영하는 힐링페이퍼 계열 Healthcare MSO
                HEALINGBREEZE에서 GU 브랜드의 Cross-border Digital Marketing을 담당했습니다.
              </p>

              {/* Simple Context Diagram */}
              <div className="bg-portfolio-bg p-8 lg:p-10">
                <div className="space-y-0">
                  <div className="border border-portfolio-light-grey bg-white p-5">
                    <p className="text-body font-semibold text-portfolio-black">HEALINGPAPER</p>
                    <p className="text-small text-portfolio-grey">강남언니</p>
                  </div>
                  <div className="flex justify-center py-1">
                    <ArrowDown size={16} className="text-portfolio-grey" />
                  </div>
                  <div className="border border-portfolio-light-grey bg-white p-5">
                    <p className="text-body font-semibold text-portfolio-black">HEALINGBREEZE</p>
                    <p className="text-small text-portfolio-grey">Healthcare MSO</p>
                  </div>
                  <div className="flex justify-center py-1">
                    <ArrowDown size={16} className="text-portfolio-grey" />
                  </div>
                  <div className="border-2 border-portfolio-black bg-white p-5">
                    <p className="text-body font-semibold text-portfolio-black">GU</p>
                    <p className="text-small text-portfolio-grey">Medical Beauty Brand</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Challenges */}
            <div className="grid md:grid-cols-3 gap-px bg-portfolio-light-grey border border-portfolio-light-grey">
              {challenges.map((c) => (
                <div key={c.title} className="bg-white p-6 lg:p-8">
                  <h3 className="text-body font-bold text-portfolio-black tracking-[0.1em] mb-2">
                    {c.title}
                  </h3>
                  <p className="text-body text-portfolio-dark-grey">{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 MARKET INTELLIGENCE → THE STRATEGY */}
      <section className="py-24 lg:py-32 bg-portfolio-black text-white">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader
              num="02"
              caption="MARKET INTELLIGENCE → THE STRATEGY"
              title={'FROM SEARCH SIGNALS\nTO MARKETING STRATEGY'}
              light
            />

            {/* Market Intelligence — inline evidence block */}
            <div className="mb-20">
              <p className="text-body-large text-portfolio-light-grey max-w-3xl leading-relaxed mb-12">
                Xiaohongshu 검색 데이터를 분석한 결과, 특정 시술명보다 여드름·모공·흉터·물광 피부와 같은
                피부 고민 및 기대 결과 키워드에서 높은 탐색 수요가 확인되었습니다.
              </p>

              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-12">
                {/* Concern keywords — ranked bars */}
                <div>
                  <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-8">
                    CONCERN / OUTCOME KEYWORDS — XIAOHONGSHU SEARCH VOLUME
                  </span>
                  <div className="space-y-5">
                    {concernKeywords.map((k) => (
                      <div key={k.keyword}>
                        <div className="flex items-baseline justify-between gap-4 mb-2">
                          <span className="text-body text-white">{k.keyword}</span>
                          <span className="text-body font-bold text-white tracking-tight">{k.display}</span>
                        </div>
                        <div className="h-1.5 bg-white/10">
                          <div
                            className="h-full bg-white"
                            style={{ width: `${(k.value / 50.8) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Insight + strategic shift */}
                <div>
                  <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-8">
                    PROCEDURE-NAME KEYWORDS
                  </span>
                  <div className="space-y-4 mb-12">
                    {procedureKeywords.map((k) => (
                      <div
                        key={k.keyword}
                        className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4"
                      >
                        <span className="text-body text-portfolio-grey">{k.keyword}</span>
                        <span className="text-body font-bold text-portfolio-grey tracking-tight">
                          {k.display}
                        </span>
                      </div>
                    ))}
                  </div>

                  <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-6">
                    STRATEGIC SHIFT
                  </span>
                  <div className="flex items-center gap-4 text-body font-bold tracking-wide mb-4">
                    <span className="text-portfolio-grey line-through decoration-white/40">
                      PROCEDURE-LED
                    </span>
                    <span className="text-portfolio-grey">→</span>
                    <span className="text-white">NEED / OUTCOME-LED CONTENT</span>
                  </div>
                  <p className="text-body text-portfolio-light-grey leading-relaxed">
                    시술명 자체보다 '모공 개선', '여드름 흉터 개선', '물광 피부'와 같은 고민·결과 중심의
                    소비자 언어를 콘텐츠 커뮤니케이션에 반영했습니다.
                  </p>
                  <p className="text-small text-portfolio-grey mt-8">
                    위 수치는 조사 시점 수집 데이터 기준이며, 시술별 인기도의 직접 비교를 의미하지 않습니다.
                  </p>
                </div>
              </div>

              <p className="text-caption text-portfolio-grey tracking-[0.2em]">
                RESEARCH SCOPE — Consumer Search · Competitor · Seasonal Trend · Platform Trend
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 0→1 CHANNEL BUILDING */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader num="03" caption="0→1 CHANNEL BUILDING" title={'STARTING\nFROM ZERO'} />
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <div>
                <p className="text-body-large text-portfolio-dark-grey leading-relaxed mb-12">
                  GU 더우인 인증 계정의 초기 콘텐츠를 기획하고 운영했습니다. 2026년 6월 8일부터 7월 6일까지
                  팔로워가 6명에서 2,181명으로 늘었습니다. 이 기간에는 인플루언서 공동 제작 콘텐츠도 발행됐습니다.
                </p>

                {/* Visual Flow */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border border-portfolio-light-grey">
                  {channelFlow.map((step, i) => (
                    <div
                      key={step}
                      className={`p-5 text-center ${i < channelFlow.length - 1 ? 'border-r border-portfolio-light-grey' : ''} ${i >= 2 ? 'max-sm:border-t max-sm:border-portfolio-light-grey' : ''} ${i === 2 ? 'max-sm:border-r-0' : ''}`}
                    >
                      <p className="text-2xl lg:text-3xl font-bold text-portfolio-black tracking-tight">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                {/* GU Main Douyin Account Performance */}
                <div className="mt-12 bg-portfolio-black text-white p-8 lg:p-10">
                  <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-8">
                    GU 더우인 인증 계정 · 2026.07.06 기준
                  </span>
                  <div className="flex flex-wrap gap-12">
                    <div>
                      <p className="text-5xl lg:text-6xl font-bold tracking-tight mb-2">2,181</p>
                      <p className="text-caption text-portfolio-grey tracking-[0.2em]">FOLLOWERS</p>
                    </div>
                    <div>
                      <p className="text-5xl lg:text-6xl font-bold tracking-tight mb-2">약 2만</p>
                      <p className="text-caption text-portfolio-grey tracking-[0.2em]">LIKES</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Screenshot */}
              <div className="flex justify-center lg:justify-end">
                <div className="w-full max-w-[360px]">
                  <div className="aspect-[9/16] overflow-hidden bg-portfolio-bg border border-portfolio-light-grey">
                    <img
                      src="/gu-douyin-main.png"
                      alt="GU Main Douyin Account"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-caption text-portfolio-grey tracking-[0.15em] mt-4 text-center">
                    GU 더우인 인증 계정 운영 화면
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 CONTENT & CHANNEL SYSTEM */}
      <section className="py-24 lg:py-32 bg-portfolio-bg">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader
              num="04"
              caption="CONTENT & CHANNEL SYSTEM"
              title={'FROM A BRAND ACCOUNT\nTO A CONTENT ECOSYSTEM'}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
              {contentChannelSystem.map((item, index) => (
                <div
                  key={item.title}
                  className={`p-6 lg:p-8 ${
                    index === 0
                      ? 'bg-portfolio-black text-white'
                      : 'bg-white border border-portfolio-light-grey'
                  }`}
                >
                  <h3
                    className={`text-body font-bold tracking-[0.1em] mb-1 ${
                      index === 0 ? 'text-white' : 'text-portfolio-black'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-small ${
                      index === 0 ? 'text-portfolio-grey' : 'text-portfolio-grey'
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Compact Channel Strip */}
            <div className="grid grid-cols-3 gap-4 lg:gap-6">
              {[
                { src: '/gu-xhs-founder.png', label: 'PEOPLE IP — XIAOHONGSHU' },
                { src: '/gu-xhs-expert.png', label: 'EXPERT IP — XIAOHONGSHU' },
                { src: '/gu-douyin-assistant.png', label: 'TESTING — DOUYIN' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="aspect-[9/16] overflow-hidden bg-white border border-portfolio-light-grey">
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-caption text-portfolio-grey tracking-[0.15em] mt-3">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 SELECTED CONTENT PERFORMANCE */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader
              num="05"
              caption="SELECTED CONTENT PERFORMANCE"
              title={'SELECTED CONTENT\nPERFORMANCE'}
            />

            {/* Cases Grid */}
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {[
                {
                  num: 'CASE 01',
                  title: 'CREATOR / VLOG CONTENT',
                  platform: 'DOUYIN',
                  format: 'Creator Collaboration / Travel Vlog',
                  metrics: [
                    { value: '21K', label: 'VIEWS' },
                    { value: '3.2K+', label: 'LIKES' },
                    { value: '600+', label: 'SHARES' },
                  ],
                  description:
                    '한국 여행 경험 안에서 브랜드 접점을 자연스럽게 연결한 크리에이터형 Native Vlog 콘텐츠를 운영했습니다.',
                  image: '/hb-case1.png',
                  imagePosition: '50% 83%',
                  postUrl: 'https://v.douyin.com/14ZibrnM2Mk/',
                  highlight: false,
                },
                {
                  num: 'CASE 02',
                  title: 'HIGH-ENGAGEMENT CREATOR CONTENT',
                  platform: 'DOUYIN',
                  format: 'Creator / Medical Beauty Content',
                  metrics: [
                    { value: '23K', label: 'VIEWS' },
                    { value: '11K', label: 'LIKES' },
                    { value: '1.2K', label: 'SHARES' },
                    { value: '325', label: 'SAVES' },
                    { value: '131', label: 'COMMENTS' },
                  ],
                  description:
                    '한국 피부과 경험과 현지 사용자 관심 포인트를 결합하고, Hook·제목·편집 문법을 플랫폼에 맞춰 현지화했습니다.',
                  image: '/hb-case2.png',
                  imagePosition: '50% 76%',
                  postUrl: 'https://v.douyin.com/s8LHvBwlPlE/',
                  highlight: true,
                },
                {
                  num: 'CASE 03',
                  title: 'TREND-DRIVEN LOCALIZED CONTENT',
                  platform: 'XIAOHONGSHU',
                  format: 'Celebrity / Face Analysis — 张凌赫 얼굴 라인 분석',
                  metrics: [
                    { value: '15K', label: 'VIEWS' },
                    { value: '224', label: 'LIKES' },
                    { value: '86', label: 'SAVES' },
                    { value: '4', label: 'COMMENTS' },
                  ],
                  description:
                    '관심도가 높은 연예인·외모 트렌드를 메디컬 뷰티 정보와 연결해 현지 콘텐츠 문법에 맞춰 로컬라이징했습니다.',
                  image: '/hb-case3.png',
                  imagePosition: '50% 76%',
                  postUrl: 'http://xhslink.com/o/9ip3fBR6fms',
                  highlight: false,
                },
                {
                  num: 'CASE 04',
                  title: 'REAL-TIME TREND CONTENT',
                  platform: 'DOUYIN',
                  format: 'Trend / K-pop IP Content — CORTIS 원장 코멘터리',
                  metrics: [
                    { value: '15K', label: 'VIEWS' },
                    { value: '337', label: 'LIKES' },
                    { value: '14', label: 'SAVES' },
                    { value: '6', label: 'COMMENTS' },
                  ],
                  description:
                    '실시간 K-pop·SNS 트렌드를 빠르게 콘텐츠화하는 Short-form 기획·제작·배포 프로세스를 실행했습니다.',
                  image: '/hb-case4.jpg',
                  imagePosition: '50% 64%',
                  postUrl: 'https://v.douyin.com/GGp94qgjiC4/',
                  highlight: false,
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className={`bg-portfolio-bg border ${
                    item.highlight ? 'border-2 border-portfolio-black' : 'border-portfolio-light-grey'
                  }`}
                >
                  {/* Screenshot */}
                  <div className="aspect-[9/16] max-h-[560px] w-full overflow-hidden bg-portfolio-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: item.imagePosition }}
                    />
                  </div>
                  <div className="p-8 lg:p-10">
                    <div className="flex items-baseline justify-between gap-4 mb-6">
                      <span className="text-caption text-portfolio-grey tracking-[0.2em]">{item.num}</span>
                      <span className="text-caption text-portfolio-grey tracking-[0.15em]">
                        {item.platform} · {item.format}
                      </span>
                    </div>
                    <h3 className="text-title text-portfolio-black mb-6 tracking-wide">{item.title}</h3>
                    {/* Metrics */}
                    <div className="flex flex-wrap gap-x-8 gap-y-4 mb-8 pb-8 border-b border-portfolio-light-grey">
                      {item.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="text-3xl lg:text-4xl font-bold text-portfolio-black tracking-tight">
                            {m.value}
                          </p>
                          <p className="text-caption text-portfolio-grey tracking-[0.15em] mt-1">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-body text-portfolio-dark-grey leading-relaxed">{item.description}</p>
                    <a
                      href={item.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 mt-6 text-small text-portfolio-grey hover:text-portfolio-black transition-colors"
                    >
                      <span className="border-b border-portfolio-light-grey group-hover/link:border-portfolio-black transition-colors tracking-[0.1em]">
                        ORIGINAL POST
                      </span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Content Operating Logic — Compact Flow */}
            <div className="mt-20 lg:mt-24 bg-portfolio-black text-white p-8 lg:p-12">
              <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-8">
                CONTENT OPERATING LOGIC
              </span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3 text-caption font-semibold tracking-[0.15em] mb-8">
                {operatingFlow.map((step, i) => (
                  <span key={step} className="flex items-center gap-3">
                    <span className="text-white px-4 py-2 border border-white/40">{step}</span>
                    {i < operatingFlow.length - 1 && <span className="text-portfolio-grey">→</span>}
                  </span>
                ))}
              </div>
              <p className="text-body text-portfolio-light-grey max-w-3xl leading-relaxed">
                시장·트렌드 인사이트를 콘텐츠로 실행하고, Organic 운영과 선택적 Paid Amplification 후 성과
                데이터를 다음 콘텐츠 전략에 반영했습니다.
              </p>
              <p className="text-small text-portfolio-grey mt-6 pt-6 border-t border-white/20">
                Selective Dou+ Paid Amplification used on selected content.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06 DATA & PERFORMANCE */}
      <section className="py-24 lg:py-32 bg-portfolio-bg">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader
              num="06"
              caption="DATA & PERFORMANCE SYSTEM"
              title={'FROM MARKETING SIGNALS\nTO REVENUE ATTRIBUTION'}
            />
            <p className="text-body-large text-portfolio-dark-grey max-w-3xl leading-relaxed mb-16">
              콘텐츠 성과부터 문의·예약·내원·결제까지 분절된 데이터를 연결해, 마케팅 활동이 실제 고객
              전환과 수익으로 어떻게 이어지는지 측정할 수 있는 Performance Measurement 구조를
              설계했습니다.
            </p>

            {/* Business Question */}
            <div className="bg-portfolio-black text-white p-8 lg:p-14 mb-20">
              <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-6">
                THE BUSINESS QUESTION
              </span>
              <h3 className="text-headline text-white leading-[1.15]">
                HOW DOES MARKETING
                <br />
                CONNECT TO REVENUE?
              </h3>
            </div>

            {/* Measurement Architecture */}
            <div className="mb-20">
              <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-8">
                MEASUREMENT ARCHITECTURE
              </span>
              <div className="flex flex-wrap items-stretch gap-y-6">
                {measurementFlow.map((item, i) => {
                  const attributed = i >= ATTRIBUTION_FROM;
                  const isLast = i === measurementFlow.length - 1;
                  return (
                    <div key={item.step} className="flex items-stretch">
                      <div>
                        {/* phase eyebrow — absolute so a wide label never widens the row */}
                        <div className="relative h-4 mb-2">
                          {item.phase && (
                            <span
                              className={`absolute left-0 top-0 whitespace-nowrap text-[10px] font-semibold tracking-[0.16em] ${
                                attributed ? 'text-[#1b4fd8]' : 'text-portfolio-grey'
                              }`}
                            >
                              {item.phase}
                            </span>
                          )}
                        </div>
                        <div
                          className={`pt-4 border-t-2 ${
                            attributed ? 'border-[#1b4fd8]' : 'border-portfolio-black'
                          }`}
                        >
                          <span className="text-caption text-portfolio-grey tracking-[0.15em] block mb-2">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <p
                            className={`text-caption font-semibold tracking-[0.12em] leading-snug whitespace-nowrap ${
                              isLast ? 'text-[#1b4fd8]' : 'text-portfolio-black'
                            }`}
                          >
                            {item.step}
                          </p>
                        </div>
                      </div>
                      {i < measurementFlow.length - 1 && (
                        <span className="self-end pb-1 mx-3 lg:mx-5 text-portfolio-grey">→</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Revenue Attribution — Dashboard Visual */}
            <div className="mb-20">
              <div className="border border-portfolio-light-grey overflow-hidden">
                {/* Narrow crop on phones so the dashboard stays legible at 390px */}
                <picture>
                  <source
                    media="(max-width: 640px)"
                    srcSet="/hb-dashboard-demo-mobile.png"
                  />
                  <img
                    src="/hb-dashboard-demo.png"
                    alt="Revenue Attribution dashboard — portfolio demo with synthetic data"
                    className="w-full h-auto"
                  />
                </picture>
              </div>
              <p className="text-small text-portfolio-grey leading-relaxed mt-4">
                Revenue Attribution 모듈 — Marketing → Visit → Payment → Revenue
              </p>
            </div>

            {/* Revenue Attribution MVP */}
            <div className="mb-20 bg-portfolio-black text-white p-8 lg:p-14">
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-6">
                <span className="text-caption text-portfolio-grey tracking-[0.2em]">
                  REVENUE ATTRIBUTION MVP · KOS DATA INTEGRATION
                </span>
                <span className="px-3 py-1 border border-white/40 text-caption font-semibold tracking-[0.15em] text-white">
                  PORTFOLIO DEMO · SYNTHETIC DATA
                </span>
              </div>

              <h3 className="text-headline text-white leading-[1.15] mb-8">
                FROM RESERVATION
                <br />
                TO ATTRIBUTED REVENUE
              </h3>

              <p className="text-body-large text-portfolio-light-grey max-w-3xl leading-relaxed mb-12">
                실제 업무에서 KOS 예약·내원·결제 데이터를 연계하여 30일 Revenue Attribution 구조를
                직접 설계·구축하고, 포트폴리오에서는 동일한 분석 구조를 Synthetic Data로
                재구성했습니다.
              </p>

              {/* Key business impact */}
              <div className="grid sm:grid-cols-3 gap-10 lg:gap-12 pt-12 border-t border-white/20">
                {attributionMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-5xl lg:text-6xl font-bold tracking-tight mb-2">{m.value}</p>
                    <p className="text-caption text-portfolio-grey tracking-[0.15em]">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Analytics capability tags */}
              <div className="flex flex-wrap gap-2 lg:gap-3 mt-12">
                {attributionCapabilities.map((c) => (
                  <span
                    key={c}
                    className="px-4 py-2 border border-white/40 text-caption font-semibold tracking-[0.15em] text-white"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-white/20">
                <p className="text-small text-portfolio-grey leading-relaxed max-w-3xl">
                  30일 성숙 코호트(Mature Cohort)를 기준으로 귀인 매출을 측정하는 구조입니다. 위
                  수치는 실제 업무에서 설계한 Attribution 로직과 데이터 트렌드를 포트폴리오용
                  Synthetic Data로 재구성한 값이며, 실제 회사 운영 실적을 나타내지 않습니다.
                </p>
              </div>
            </div>

            {/* System Scope — 8 Analytics Modules */}
            <div className="mb-20">
              <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-6">
                8 ANALYTICS MODULES
              </span>
              <p className="text-body text-portfolio-dark-grey leading-loose max-w-4xl">
                {analyticsModules.map((m, i) => (
                  <span key={m}>
                    {i > 0 && <span className="text-portfolio-grey mx-2">·</span>}
                    <span
                      className={
                        m === 'Revenue Attribution'
                          ? 'text-portfolio-black font-semibold'
                          : undefined
                      }
                    >
                      {m}
                    </span>
                  </span>
                ))}
              </p>
              <p className="text-small text-portfolio-grey leading-relaxed mt-6 max-w-3xl">
                Revenue Attribution은 이 Marketing Performance System의 최종 측정 레이어입니다.
              </p>
            </div>

            {/* Live Dashboard CTA */}
            <div className="mb-20 pt-10 border-t border-portfolio-light-grey flex flex-wrap items-start gap-6 lg:gap-10">
              <a
                href="https://vinnieoni.github.io/hb-china-dashboard-demo/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 border-2 border-portfolio-black text-portfolio-black text-sm font-semibold tracking-[0.15em] transition-all duration-300 hover:bg-portfolio-black hover:text-white"
              >
                <span>VIEW LIVE DASHBOARD</span>
                <ExternalLink
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
              <div className="max-w-md">
                <p className="text-caption font-semibold text-portfolio-black tracking-[0.15em] mb-2">
                  PORTFOLIO DEMO · SYNTHETIC DATA
                </p>
                <p className="text-small text-portfolio-grey leading-relaxed">
                  실제 업무에서 설계한 분석 구조를 포트폴리오용 Synthetic Data로 재구성했습니다. 표시된
                  수치는 실제 회사 운영 실적을 나타내지 않습니다.
                </p>
                <p className="text-small text-portfolio-grey leading-relaxed mt-2">
                  All displayed values are synthetic and do not represent actual company performance.
                </p>
              </div>
            </div>

            {/* My Role */}
            <div className="pt-8 border-t border-portfolio-light-grey">
              <span className="text-caption text-portfolio-grey tracking-[0.2em] block mb-4">MY ROLE</span>
              <p className="text-body-large text-portfolio-black font-medium leading-relaxed">
                Market Research · Strategy · Content Planning · Channel Operation · Performance Analysis ·
                Dashboard Planning & Building · Revenue Attribution Design · AI-assisted Creative Execution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 WHAT THIS PROJECT PROVES */}
      <section className="py-24 lg:py-32 bg-portfolio-black text-white">
        <div className="section-padding">
          <div className="container-wide">
            <SectionHeader
              num="07"
              caption="WHAT THIS PROJECT PROVES"
              title={'FROM CONTENT EXECUTION\nTO MEASURABLE REVENUE'}
              light
            />
            <p className="text-body-large text-portfolio-light-grey max-w-3xl leading-relaxed">
              시장 이해를 기반으로 채널 구축, 콘텐츠 실행, 퍼포먼스 분석, 데이터 기반 의사결정까지 연결하는
              Digital Marketing Cycle을 직접 설계하고 운영했으며, 마케팅 성과를 실제 매출까지 추적하는
              측정 체계로 확장했습니다.
            </p>
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="py-20 bg-portfolio-bg">
        <div className="section-padding">
          <div className="container-wide flex justify-center">
            <button
              onClick={handleBack}
              className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-portfolio-black text-portfolio-black text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-portfolio-black hover:text-white"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              <span>프로젝트로 돌아가기</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
