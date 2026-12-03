"use client";

import { MapPin } from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import MoroccoFactoryMap from "@/components/about/MoroccoFactoryMap";

export default function AboutHeroVisual() {
  const t = useTranslations("about");

  return (
    <aside
      className="relative flex w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] lg:h-full flex-col"
      aria-label={t.visualAria}
    >
      <div className="relative flex flex-col sm:flex-row flex-1 gap-5 sm:gap-3 lg:gap-2 items-start justify-end lg:pt-2">
        <div className="flex flex-col z-10 max-w-[320px] sm:max-w-[300px] pt-8 sm:pt-10 lg:pt-16 lg:pe-1">
          <p className="font-serif text-4xl sm:text-5xl font-semibold text-foreground leading-[1.05]">
            {t.visualCity}
          </p>
          <p className="mt-2 text-xl sm:text-2xl text-foreground/75 font-light">
            {t.visualCountry}
          </p>
          <p className="mt-6 text-base sm:text-lg text-foreground/85 font-light leading-relaxed">
            {t.visualBlurb}
          </p>
        </div>

        <div className="flex flex-col shrink-0 items-center gap-6">
          <div className="relative w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[440px]">
            <MoroccoFactoryMap ariaLabel={t.mapAlt} />
          </div>

          <p className="inline-flex items-center gap-2 text-base font-medium text-foreground">
            <MapPin
              className="h-5 w-5 text-rose shrink-0"
              strokeWidth={2}
              aria-hidden
            />
            {t.visualFooter}
          </p>
        </div>
      </div>
    </aside>
  );
}
