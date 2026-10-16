"use client";

import { useMemo, useState } from "react";
import { Coins, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";

const MIN_COINS = 1000;
const PERSONAL_MAX_COINS = 2000000;
const AGENCY_MAX_COINS = 20000000;
const PERSONAL_DISCOUNT = 0.1;
const AGENCY_DISCOUNT = 0.2;
const COIN_TO_USD = 0.012975;

export default function CoinsPage() {
  const [tab, setTab] = useState<"PERSONAL" | "AGENCY">("PERSONAL");
  const [coinAmount, setCoinAmount] = useState(100000);
  const [state, setState] = useState<"select" | "success">("select");

  const isAgency = tab === "AGENCY";
  const discount = isAgency ? AGENCY_DISCOUNT : PERSONAL_DISCOUNT;
  const maxCoins = isAgency ? AGENCY_MAX_COINS : PERSONAL_MAX_COINS;

  const { reference, total } = useMemo(() => {
    const base = coinAmount * COIN_TO_USD;
    const discounted = base * (1 - discount);
    return {
      reference: base,
      total: discounted,
    };
  }, [coinAmount, discount]);

  const handleTabChange = (newTab: "PERSONAL" | "AGENCY") => {
    setTab(newTab);
    const newMax = newTab === "AGENCY" ? AGENCY_MAX_COINS : PERSONAL_MAX_COINS;
    if (coinAmount > newMax) {
      setCoinAmount(newMax);
    }
  };

  if (state === "success") {
    return (
      <Container className="py-24 text-center max-w-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
          <Coins className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-text-primary">Request recorded.</h1>
        <p className="mt-3 text-text-secondary leading-relaxed">
          Your request for {coinAmount.toLocaleString()} coins (${total.toFixed(2)}) has been stored. Frenzone confirms pricing and
          availability securely at checkout.
        </p>
        <button
          type="button"
          onClick={() => setState("select")}
          className="mt-8 inline-flex items-center rounded-full bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-hover transition-colors cursor-pointer"
        >
          Back to coin store
        </button>
      </Container>
    );
  }

  return (
    <Container className="py-14 sm:py-20">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#71717a] mb-3">
          COIN PURCHASE PORTAL
        </p>
        <h1 className="text-[clamp(36px,5vw,56px)] font-normal tracking-[-0.055em] text-[#18181b] leading-[1] whitespace-nowrap">
          Choose coins with one simple slider.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#71717a] leading-relaxed max-w-2xl mx-auto">
          Every Frenzone app user can sign in with the same app credentials and buy coins for the same account. Personal purchases get 10% off up to 2M daily; approved Agency inventory purchases get 20% off up to 20M daily.
        </p>
      </div>

      {/* Main Single Card - Matches screenshot exactly */}
      <div className="max-w-[720px] mx-auto rounded-[1.75rem] border border-[#e4e4e7] bg-white p-6 sm:p-10 shadow-sm">
        {/* Tab Switcher */}
        <div className="rounded-2xl bg-[#f4f4f5] p-1.5 grid grid-cols-2 gap-1 mb-8">
          <button
            type="button"
            onClick={() => handleTabChange("PERSONAL")}
            className={`rounded-xl py-3 px-4 text-sm font-bold transition-all cursor-pointer ${
              tab === "PERSONAL"
                ? "bg-white text-[#18181b] shadow-sm"
                : "text-[#71717a] hover:text-[#18181b]"
            }`}
          >
            Personal app account
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("AGENCY")}
            className={`rounded-xl py-3 px-4 text-sm font-bold transition-all cursor-pointer ${
              tab === "AGENCY"
                ? "bg-white text-[#18181b] shadow-sm"
                : "text-[#71717a] hover:text-[#18181b]"
            }`}
          >
            Agency inventory
          </button>
        </div>

        {/* Amount Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-[#71717a]">Coin amount</span>
          <div className="flex items-center gap-1.5">
            <span className="text-3xl sm:text-4xl font-extrabold text-[#18181b]">
              {coinAmount.toLocaleString()}
            </span>
            <Coins className="h-6 w-6 text-[#ff8a00]" />
          </div>
        </div>

        {/* Custom Styled Range Slider */}
        <div className="mb-2">
          <input
            type="range"
            min={MIN_COINS}
            max={maxCoins}
            step={1000}
            value={coinAmount}
            onChange={(e) => setCoinAmount(Number(e.target.value))}
            className="w-full accent-brand cursor-pointer h-2 bg-zinc-800 rounded-lg"
          />
        </div>

        {/* Slider Min / Max Labels */}
        <div className="flex justify-between text-xs text-[#a1a1aa] mb-8">
          <span>{MIN_COINS.toLocaleString()}</span>
          <span>{maxCoins.toLocaleString()}</span>
        </div>

        {/* 3 Stat Boxes */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
          <div className="rounded-2xl bg-[#f4f4f5] p-4">
            <p className="text-xs text-[#71717a] font-medium mb-1">In-app reference</p>
            <p className="text-lg sm:text-xl font-bold text-[#18181b]">
              ${reference.toFixed(2)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#f4f4f5] p-4">
            <p className="text-xs text-[#71717a] font-medium mb-1">Portal discount</p>
            <p className="text-lg sm:text-xl font-bold text-[#18181b]">
              {Math.round(discount * 100)}%
            </p>
          </div>
          <div className="rounded-2xl bg-[#f4f4f5] p-4">
            <p className="text-xs text-[#71717a] font-medium mb-1">Estimated total</p>
            <p className="text-lg sm:text-xl font-bold text-[#18181b]">
              ${total.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Notice Banner */}
        <div className="rounded-2xl bg-[#fff7ed] border border-[#fed7aa] p-4 flex items-center gap-3 mb-6">
          <ShieldCheck className="h-5 w-5 text-[#18181b] shrink-0" />
          <p className="text-xs sm:text-sm text-[#18181b] font-medium">
            Daily account limits are enforced. Payment completes after provider integration.
          </p>
        </div>

        {/* Primary CTA Button */}
        <button
          type="button"
          onClick={() => setState("success")}
          className="w-full rounded-full bg-brand hover:bg-brand-hover py-4 text-base font-bold text-white transition-colors cursor-pointer shadow-sm"
        >
          Create purchase request
        </button>
      </div>
    </Container>
  );
}
