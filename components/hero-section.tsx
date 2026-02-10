import React from "react"
import { CheckCircle2, Clock, Shield, Users } from "lucide-react"

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground">
      {icon}
      {text}
    </span>
  )
}

function BulletPoint({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <span>{text}</span>
    </li>
  )
}

export default function HeroSection() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-background px-4 py-16 md:py-24">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Trust Badges */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <Badge
              icon={<Shield className="h-3.5 w-3.5" aria-hidden="true" />}
              text="不需輸入金額"
            />
            <Badge
              icon={<Clock className="h-3.5 w-3.5" aria-hidden="true" />}
              text="約 3–5 分鐘"
            />
            <Badge
              icon={<Users className="h-3.5 w-3.5" aria-hidden="true" />}
              text="已有 10,000+ 人完成"
            />
          </div>

          {/* Main Headline */}
          <h1 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-[2.6rem] lg:leading-tight">
            {'用 '}
            <span className="text-primary">10</span>
            {' 題，快速了解'}
            <br />
            <span className="text-primary">{'你現在的財務韌性狀態'}</span>
          </h1>

          {/* Subheadline */}
          <h2 className="mb-8 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {'不是算你有多少錢，'}
            <br className="hidden md:block" />
            {'而是整理現在的生活，是穩定、吃力，還是需要多留意。'}
          </h2>

          {/* Trust-building bullet points */}
          <ul className="mb-10 flex flex-col gap-3" role="list">
            <BulletPoint text="不用輸入金額或個人資料" />
            <BulletPoint text="沒有對錯，也不會貼標籤" />
            <BulletPoint text="結果會用圖表與狀態說明，幫助你理解現況" />
          </ul>

          {/* Primary CTA */}
          <div className="flex flex-col items-center lg:items-start">
            <button
              type="button"
              className="rounded-lg bg-gradient-to-r from-[#F6A5B5] to-[#F6C373] px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {'確認你的財務韌性'}
            </button>
            <span className="mt-2.5 text-xs text-muted-foreground">
              {'約 3–5 分鐘完成'}
            </span>
          </div>

          {/* Secondary reassurance */}
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-muted-foreground/70">
            {'你不需要立刻改變什麼，先把現在的狀況看清楚就好。'}
          </p>
        </div>
      </div>
    </section>
  )
}
