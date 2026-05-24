import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Check,
  CreditCard,
  Landmark,
  LineChart,
  LockKeyhole,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  WalletCards,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const stats = [
  { value: "$2.4B", label: "monthly payments routed" },
  { value: "99.99%", label: "platform availability" },
  { value: "4 min", label: "average account setup" },
];

const features = [
  {
    icon: WalletCards,
    title: "See every account clearly",
    description:
      "Bring checking, savings, cards, and team balances into one calm command center.",
  },
  {
    icon: ReceiptText,
    title: "Know what is coming next",
    description:
      "Track bills, payroll, vendor payments, and deposits before they affect cashflow.",
  },
  {
    icon: ShieldCheck,
    title: "Move money with confidence",
    description:
      "Use approvals, alerts, access controls, and encrypted details for safer operations.",
  },
];

const activity = [
  { name: "Client payment", type: "Settled", amount: "+$18,430.00" },
  { name: "Vendor batch", type: "Scheduled", amount: "-$4,820.50" },
  { name: "Payroll reserve", type: "Transfer", amount: "-$12,000.00" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b10] text-[#f7f4eb]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a className="flex items-center gap-3" href="#">
          <span className="flex size-10 items-center justify-center rounded-lg bg-[#c9a45b] text-[#15110a] shadow-sm shadow-black/30">
            <Landmark className="size-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold">BankFlow</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#b9b5c6] md:flex">
          <a className="transition hover:text-white" href="#features">
            Features
          </a>
          <a className="transition hover:text-white" href="#security">
            Security
          </a>
          <a className="transition hover:text-white" href="#pricing">
            Pricing
          </a>
        </nav>
        <Button
          asChild
          className="h-10 rounded-lg bg-[#c9a45b] px-4 text-[#15110a] hover:bg-[#d8b76f]"
        >
          <a href="#start">
            Open account
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </Button>
      </header>

      <section className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pb-24 lg:pt-14">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-[#2a2632] bg-[#15131a] px-3 py-2 text-sm font-medium text-[#c9c4d0] shadow-sm shadow-black/30">
            <Sparkles className="size-4 text-[#c9a45b]" aria-hidden="true" />
            Banking, payments, and cashflow in one place
          </div>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
            BankFlow
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#c9c4d0] sm:text-xl">
            A modern banking application for people and teams who want faster
            payments, cleaner balances, and fewer surprises around money.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-lg bg-[#c9a45b] px-5 text-base text-[#15110a] hover:bg-[#d8b76f]"
            >
              <a href="#start">
                Start banking
                <ArrowRight className="size-5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-lg border-[#34303d] bg-[#15131a] px-5 text-base text-white hover:bg-[#1d1a24] hover:text-white"
            >
              <a href="#demo">View dashboard</a>
            </Button>
          </div>
          <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm leading-5 text-[#9f9aab]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="demo"
          className="relative overflow-hidden rounded-lg border border-[#2a2632] bg-[#15131a] shadow-2xl shadow-black/40"
        >
          <div className="flex items-center justify-between border-b border-[#2a2632] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-[#e06955]" />
              <span className="size-3 rounded-full bg-[#e2b34f]" />
              <span className="size-3 rounded-full bg-[#5aa66b]" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-[#1d1a24] px-3 py-1.5 text-xs font-medium text-[#c9c4d0]">
              <LockKeyhole className="size-3.5" aria-hidden="true" />
              Secured workspace
            </div>
          </div>
          <div className="grid min-h-[520px] gap-0 lg:grid-cols-[220px_1fr]">
            <aside className="hidden border-r border-[#2a2632] bg-[#100f14] p-5 lg:block">
              <div className="mb-8 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-[#c9a45b] text-[#15110a]">
                  <Landmark className="size-4" aria-hidden="true" />
                </span>
                <span className="font-semibold">BankFlow</span>
              </div>
              {["Overview", "Accounts", "Payments", "Cards", "Reports"].map(
                (item, index) => (
                  <div
                    className={`mb-2 rounded-lg px-3 py-2 text-sm font-medium ${
                      index === 0
                        ? "bg-[#2a2417] text-white"
                        : "text-[#9f9aab]"
                    }`}
                    key={item}
                  >
                    {item}
                  </div>
                ),
              )}
            </aside>
            <div className="p-4 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-[#9f9aab]">
                    Total balance
                  </p>
                  <p className="mt-1 text-4xl font-semibold text-white">
                    $842,910.24
                  </p>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-[#34303d] px-3 py-2 text-sm font-medium text-[#c9c4d0]">
                  <Bell className="size-4 text-[#c9a45b]" aria-hidden="true" />
                  3 approvals due
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  ["Operating", "$512,340", "12.4% growth"],
                  ["Tax vault", "$88,500", "Protected"],
                  ["Card spend", "$24,760", "On track"],
                ].map(([label, amount, note]) => (
                  <div
                    className="rounded-lg border border-[#2a2632] bg-[#100f14] p-4"
                    key={label}
                  >
                    <p className="text-sm font-medium text-[#9f9aab]">
                      {label}
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-white">
                      {amount}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#d8b76f]">
                      {note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_260px]">
                <div className="rounded-lg border border-[#2a2632] bg-[#100f14] p-4">
                  <div className="mb-5 flex items-center justify-between">
                    <p className="font-semibold text-white">Cashflow forecast</p>
                    <LineChart
                      className="size-5 text-[#d8b76f]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex h-48 items-end gap-3">
                    {[42, 58, 51, 72, 64, 86, 78, 92, 84].map(
                      (height, index) => (
                        <div
                          className="flex flex-1 items-end rounded-lg bg-[#1d1a24]"
                          key={`${height}-${index}`}
                        >
                          <div
                            className="w-full rounded-lg bg-[#c9a45b]"
                            style={{ height: `${height}%` }}
                          />
                        </div>
                      ),
                    )}
                  </div>
                </div>
                <div className="rounded-lg border border-[#3b3424] bg-[#2a2417] p-4 text-white">
                  <div className="flex items-center justify-between">
                    <CreditCard className="size-6" aria-hidden="true" />
                    <span className="text-xs text-white/70">Virtual card</span>
                  </div>
                  <p className="mt-14 text-lg font-semibold">Operations</p>
                  <p className="mt-1 text-sm text-white/70">**** 2948</p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-[#2a2632] bg-[#100f14]">
                {activity.map((item) => (
                  <div
                    className="flex items-center justify-between gap-4 border-b border-[#27232e] px-4 py-3 last:border-b-0"
                    key={item.name}
                  >
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-sm text-[#9f9aab]">{item.type}</p>
                    </div>
                    <p className="text-right font-semibold text-white">
                      {item.amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="border-y border-[#2a2632] bg-[#100f14] px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-normal text-[#d8b76f]">
              Everyday banking, upgraded
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Everything important about your money, visible at a glance.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                className="rounded-lg border border-[#2a2632] bg-[#15131a] p-6"
                key={feature.title}
              >
                <feature.icon
                  className="size-8 text-[#d8b76f]"
                  aria-hidden="true"
                />
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-[#b9b5c6]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="security"
        className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-[#c9a45b]">
            Secure by design
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Banking controls that keep pace with real money movement.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Multi-step approvals for outgoing transfers",
            "Role-based access across every account",
            "Real-time alerts for unusual activity",
            "Encrypted account and routing details",
          ].map((item) => (
            <div
              className="flex items-start gap-3 rounded-lg border border-[#2a2632] bg-[#15131a] p-5"
              key={item}
            >
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-[#2a2417] text-[#d8b76f]">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <p className="font-medium leading-7 text-[#ded9e8]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="pricing"
        className="bg-[#100f14] px-5 py-16 text-white sm:px-8 lg:px-10"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#b9b5c6]">
              <BadgeCheck className="size-5 text-[#d8b76f]" aria-hidden="true" />
              No monthly minimums during launch
            </div>
            <h2 className="text-3xl font-semibold sm:text-5xl">
              Ready for a calmer way to bank?
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#b9b5c6]">
              Open a BankFlow workspace, connect your accounts, and manage
              payments, cards, and forecasts from one secure place.
            </p>
          </div>
          <div id="start" className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button
              asChild
              className="h-12 rounded-lg bg-white px-5 text-base text-[#102018] hover:bg-[#eef2e8]"
            >
              <a href="#">
                Create workspace
                <Zap className="size-5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-lg border-white/20 bg-transparent px-5 text-base text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#">Talk to sales</a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
