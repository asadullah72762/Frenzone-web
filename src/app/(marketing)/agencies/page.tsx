"use client";

import { useState } from "react";
import { Container } from "@/components/layout/container";
import { MarketingCtaButton } from "@/components/marketing/marketing-cta-button";

export default function AgenciesPage() {
  const [creatorsCount, setCreatorsCount] = useState(15);
  const [avgRevenuePerCreator, setAvgRevenuePerCreator] = useState(4000);

  // Agency 5% commission estimation
  const grossNetworkRevenue = creatorsCount * avgRevenuePerCreator;
  const estAgencyCommission = Math.round(grossNetworkRevenue * 0.05);

  const creatorBenefits = [
    {
      title: "Dedicated Agency Dashboard",
      description:
        "Access a dedicated Agency Dashboard to manage your creators, track activity, monitor earnings and commissions, manage coin inventory and transfers, and view performance data.",
    },
    {
      title: "Frenzone VIP Events",
      description:
        "Get access to selected Frenzone VIP events, agency activities, official campaigns, competitions, and networking opportunities.",
    },
    {
      title: "More Visibility for Your Creators",
      description:
        "Help your creators gain additional exposure through official Frenzone activities, PK battles, campaigns, events, and discovery opportunities.",
    },
    {
      title: "Free Verified Accounts",
      description:
        "Eligible creators represented by an approved Frenzone Agency can receive Frenzone verification at no additional cost while they remain eligible under the agency program.",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-text-muted">Agency program</p>
            <h1 className="mt-4 text-[clamp(44px,6vw,72px)] font-normal tracking-[-0.055em] text-text-primary leading-[0.98]">
              Build a managed creator network.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-text-secondary leading-relaxed">
              Manage creators, compliance, commissions, invoices and coin operations.
            </p>
            <MarketingCtaButton
              type="agency"
              defaultText="Apply now"
              defaultHref="/agency-apply"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-brand-hover transition-colors"
            />
          </div>
          <div className="overflow-hidden rounded-4xl aspect-square">
            <img
              src="https://frenzone-creator-agency.frenzonelive.chatgpt.site/assets/frenzone-office.jpg"
              alt="Frenzone office"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>

      {/* Stats */}
      <section className="bg-surface-muted py-14">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-4xl font-black text-text-primary">20M</p>
              <p className="mt-1 text-text-muted">daily coin limit</p>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-4xl font-black text-text-primary">20%</p>
              <p className="mt-1 text-text-muted">Agency purchase discount</p>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-4xl font-black text-text-primary">11–18%</p>
              <p className="mt-1 text-text-muted">transfer discount</p>
            </div>
            <div className="rounded-3xl bg-surface p-6">
              <p className="text-4xl font-black text-text-primary">$5,000</p>
              <p className="mt-1 text-text-muted">security deposit</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Agency Commission Calculator */}
      <section id="agency-calculator" className="py-16 border-b border-border">
        <Container>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-text-primary">Interactive Agency Commission Calculator</h2>
              <p className="text-sm text-text-secondary">
                Estimate monthly agency earnings based on a 5% commission split across your creator network.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
              <div className="grid gap-8 md:grid-cols-2 items-center">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm font-bold text-text-primary mb-2">
                      <span>Managed Creators Roster</span>
                      <span className="text-brand">{creatorsCount} Creators</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={100}
                      value={creatorsCount}
                      onChange={(e) => setCreatorsCount(Number(e.target.value))}
                      className="w-full accent-brand cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-bold text-text-primary mb-2">
                      <span>Avg. Gross Revenue per Creator</span>
                      <span className="text-brand">${avgRevenuePerCreator.toLocaleString()} / mo</span>
                    </div>
                    <input
                      type="range"
                      min={500}
                      max={20000}
                      step={500}
                      value={avgRevenuePerCreator}
                      onChange={(e) => setAvgRevenuePerCreator(Number(e.target.value))}
                      className="w-full accent-brand cursor-pointer"
                    />
                  </div>
                </div>

                <div className="rounded-2xl bg-brand p-6 text-white text-center space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/80">Est. Agency Commission (5%)</span>
                  <p className="text-4xl font-black">
                    ${estAgencyCommission.toLocaleString()} <span className="text-sm font-semibold">USD / mo</span>
                  </p>
                  <p className="text-xs text-white/70">Gross Network Revenue: ${grossNetworkRevenue.toLocaleString()} USD</p>
                  <div className="pt-2">
                    <MarketingCtaButton
                      type="agency"
                      defaultText="Become Partner Agency"
                      defaultHref="/agency-apply"
                      className="w-full inline-flex items-center justify-center h-10 px-4 rounded-full font-bold bg-white text-brand hover:bg-white/90 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why join Frenzone section */}
      <section className="py-16 bg-surface-muted">
        <Container>
          <div className="max-w-4xl mx-auto">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-text-muted">Why should an agency join Frenzone Live?</p>
            <h2 className="text-3xl font-bold text-text-primary md:text-4xl">
              Build and manage your creator network with dedicated tools, exclusive opportunities, and direct benefits for your talent.
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {creatorBenefits.map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
                  <h3 className="text-lg font-bold text-text-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-text-secondary">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-brand/20 bg-brand/5 p-6 text-center">
              <p className="text-2xl font-bold text-text-primary">Build your creator network with Frenzone Live</p>
              <p className="mt-3 text-base text-text-secondary">
                Recruit talent. Develop creators. Grow your agency. Participate in official events and build your presence on Frenzone Live.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
