import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';

const sections = [
  { id: 'gu-results', label: '성과' },
  { id: 'gu-campaigns', label: '프로젝트' },
  { id: 'gu-measurement', label: '성과 측정' },
];

const campaigns = [
  {
    brand: 'Genabelle',
    title: '중국 시장 진단과 90일 실행안',
    role: '경쟁 브랜드, 채널별 가격, 구매 경로를 조사하고 중국 시장 실행안 수립에 참여했습니다.',
    outcome: '중국 현지 파트너가 팀의 실행 방향을 바탕으로 현지 운영을 진행했습니다.',
  },
  {
    brand: 'GU Clinic × ATEEZ',
    title: '굿즈 캠페인과 인플루언서 협업',
    role: '중국 타깃 인플루언서를 섭외하고 촬영 일정을 조율했습니다.',
    outcome: '2026년 10월 19일 캠페인 개시. 중국 타깃 콘텐츠를 샤오홍슈와 더우인 등에 발행했습니다.',
  },
  {
    brand: 'ULTLINE',
    title: '중국 메가 크리에이터 협업',
    role: '현지 파트너와 함께 크리에이터 협업과 방문 일정을 조율했습니다.',
    outcome: '2026년 11월 19일 방문 완료. 협업 당시 크리에이터의 팔로워는 샤오홍슈 483만 명, 더우인 213만 명이었습니다.',
  },
];

const examples = [
  {
    title: '인플루언서 공동 제작 브이로그',
    image: '/hb-case1.png',
    position: '50% 78%',
    href: 'https://v.douyin.com/14ZibrnM2Mk/',
  },
  {
    title: 'K-pop 트렌드 기반 숏폼',
    image: '/hb-case4.jpg',
    position: '50% 66%',
    href: 'https://v.douyin.com/GGp94qgjiC4/',
  },
];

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
  return (
    <div className="min-h-screen bg-[#f6f7fa] text-[#172039]">
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="프로젝트 탐색" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-blue-700">
            <ArrowLeft size={16} aria-hidden="true" /> 프로젝트 목록
          </a>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            {sections.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => document.getElementById(id)?.scrollIntoView()}
                className="hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-blue-700">HEALINGBREEZE / GU · 2026.05–현재</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            GU 중국 시장 마케팅
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            더우인 인증 계정 운영, 중국 인플루언서 협업, 현지 파트너와의 캠페인 실행을 담당했습니다.
          </p>
        </div>

        <section id="gu-results" aria-labelledby="gu-results-title" className="scroll-mt-6 space-y-6">
          <div className="flex items-center gap-2">
            <ArrowDown size={19} className="text-blue-700" aria-hidden="true" />
            <h2 id="gu-results-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">채널 운영 성과</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { value: '6 → 2,181', label: 'GU 더우인 인증 계정 팔로워', scope: '2026.06.08–07.06 주간 보고' },
              { value: '약 2만', label: 'GU 더우인 인증 계정 누적 좋아요', scope: '2026.07.06 주간 보고' },
              { value: '5,322', label: '샤오홍슈 11월 발행 4건 누적 조회', scope: '게시물 관리 화면 확인 기준' },
            ].map(({ value, label, scope }) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <p className="whitespace-nowrap text-3xl font-semibold tabular-nums tracking-tight text-blue-700 lg:text-4xl">{value}</p>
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
        </section>

        <section id="gu-campaigns" aria-labelledby="gu-campaigns-title" className="scroll-mt-6">
          <h2 id="gu-campaigns-title" className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">중국 시장 프로젝트</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {campaigns.map(({ brand, title, role, outcome }) => (
              <article key={brand} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
                <p className="text-sm font-semibold text-blue-700">{brand}</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{role}</p>
                <p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600">{outcome}</p>
              </article>
            ))}
          </div>

          <h3 className="mb-3 mt-8 text-lg font-semibold">제작 콘텐츠</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {examples.map(({ title, image, position, href }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 overflow-hidden rounded-xl border border-slate-200 bg-white pr-4 hover:border-blue-500"
              >
                <img src={image} alt="" style={{ objectPosition: position }} className="h-24 w-28 shrink-0 object-cover" loading="lazy" />
                <span className="grow text-sm font-semibold">{title}</span>
                <ArrowUpRight size={17} className="shrink-0 text-blue-700" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>

        <section id="gu-measurement" aria-labelledby="gu-measurement-title" className="scroll-mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <h2 id="gu-measurement-title" className="text-2xl font-semibold tracking-tight">성과 측정 대시보드</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                콘텐츠 유입에서 문의, 예약, 방문, 결제까지 단계별로 확인하도록 설계했습니다.
                공개 데모 화면의 수치는 가상 데이터입니다.
              </p>
              <a href="https://vinnieoni.github.io/hb-china-dashboard-demo/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline">
                대시보드 데모 보기 <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <img
              src="/hb-dashboard-demo.png"
              alt="가상 데이터로 재구성한 고객 유입 및 전환 대시보드"
              className="w-full rounded-lg border border-slate-200"
              loading="lazy"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
