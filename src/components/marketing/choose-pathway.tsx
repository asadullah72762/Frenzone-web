"use client";

import Link from "next/link";
import { User, Building2, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";

export function ChoosePathway() {
  return (
    <section className="bg-[#f5f5f3] py-8 sm:py-12 border-y border-border-subtle/60">
      <Container>
        {/* Section title */}
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#71717a] mb-4 sm:mb-5">
          CHOOSE YOUR PATHWAY
        </p>

        {/* 2-column cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Creator Program Card */}
          <Link
            href="/creators"
            className="group block rounded-[1.25rem] border border-[#e4e4e7] bg-white p-6 sm:p-7 lg:p-8 transition-all duration-200 hover:border-brand/40 hover:shadow-md"
          >
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                {/* Icon */}
                <div className="mb-3">
                  <User className="h-8 w-8 text-brand stroke-[2]" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-medium tracking-[-0.03em] text-[#18181b] leading-tight">
                  Creator program
                </h3>

                {/* Description */}
                <p className="mt-1.5 text-xs sm:text-sm text-[#71717a] leading-relaxed">
                  Performance, referrals, earnings and payout requests.
                </p>
              </div>

              {/* Action link */}
              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#09090b] group-hover:gap-2.5 transition-all">
                  Explore
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </div>
            </div>
          </Link>

          {/* Agency Program Card */}
          <Link
            href="/agencies"
            className="group block rounded-[1.25rem] border border-[#e4e4e7] bg-white p-6 sm:p-7 lg:p-8 transition-all duration-200 hover:border-brand/40 hover:shadow-md"
          >
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                {/* Icon */}
                <div className="mb-3">
                  <Building2 className="h-8 w-8 text-brand stroke-[2]" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl lg:text-[1.75rem] font-medium tracking-[-0.03em] text-[#18181b] leading-tight">
                  Agency program
                </h3>

                {/* Description */}
                <p className="mt-1.5 text-xs sm:text-sm text-[#71717a] leading-relaxed">
                  Creator roster, commissions, invoices and bulk coin operations.
                </p>
              </div>

              {/* Action link */}
              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#09090b] group-hover:gap-2.5 transition-all">
                  Explore
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
