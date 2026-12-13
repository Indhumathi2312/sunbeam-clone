"use client";

import { useState } from "react";
import { heroData, ShowcaseTabId } from "@/data/hero";
import { ActionButton, SecondaryButton } from "./ActionButton";
import { HeroYellowMascot } from "./Mascots";

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>("crm");
  const [activeCardId, setActiveCardId] = useState<string>(
    heroData.benefitCards[0].id
  );

  return (
    <section className="relative flex w-full flex-col items-center gap-5 overflow-hidden pt-[120px] pb-10 min-[810px]:pt-20 min-[1200px]:py-10">
      {/* Main Hero Canvas */}
      <div className="relative flex min-h-[600px] w-full max-w-[1240px] flex-col items-center justify-center rounded-[24px] py-20">
        {/* Floating Decorative Elements */}
        <div aria-hidden="true" className="hero-dec-pink animate-mascot-float">
          <img
            src={heroData.decorations.pinkMascot.src}
            alt={heroData.decorations.pinkMascot.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div
          aria-hidden="true"
          className="hero-dec-blue animate-mascot-float-slow"
        >
          <img
            src={heroData.decorations.blueMascot.src}
            alt={heroData.decorations.blueMascot.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div aria-hidden="true" className="hero-dec-yellow animate-mascot-float">
          <HeroYellowMascot />
        </div>

        <div aria-hidden="true" className="hero-dec-circle">
          <img
            src={heroData.decorations.blueCircle.src}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div aria-hidden="true" className="hero-dec-square">
          <img
            src={heroData.decorations.greenSquare.src}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* Hero Copy & CTAs */}
        <div className="relative z-10 flex w-full flex-col items-center gap-10 px-5">
          <div className="flex w-full flex-col items-center gap-5">
            {/* Reviews Badge */}
            <div className="flex items-center gap-2">
              <img
                src={heroData.starsIcon}
                alt="5 out of 5 stars"
                className="h-3 w-[68px]"
              />
              <p className="font-sans-jost text-[16px] font-normal leading-[1.4em] text-[#535353]">
                {heroData.reviewsCount}
              </p>
            </div>

            {/* Headline */}
            <h1 className="font-display max-w-[780px] text-center text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] min-[810px]:text-[55px] min-[1200px]:text-[64px]">
              {heroData.headline}
            </h1>

            {/* Subtitle */}
            <p className="font-sans-jost max-w-[520px] text-center text-[18px] font-normal leading-[1.4em] text-[#535353] min-[320px]:text-[19px] md:text-[21px]">
              {heroData.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <ActionButton
              label={heroData.primaryCta.label}
              href={heroData.primaryCta.href}
            />
            <SecondaryButton
              label={heroData.secondaryCta.label}
              href={heroData.secondaryCta.href}
            />
          </div>
        </div>
      </div>

      {/* Product Showcase Tabs + Interactive Screen */}
      <div className="relative z-10 flex w-full max-w-[1200px] flex-col items-center gap-5 px-5 pb-8">
        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="Sunbeam product modules"
          className="flex w-full max-w-[676px] snap-x snap-proximity items-center justify-start gap-3 overflow-x-auto py-1 min-[810px]:justify-center"
        >
          {heroData.showcaseTabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 snap-start cursor-pointer items-center gap-2 rounded-[100px] border px-4 py-2 font-sans-jost text-[14px] transition-all duration-200 ${
                  isSelected
                    ? "border-[#e9e6e1] bg-[#eeebe7] font-medium text-[#1a1a1a]"
                    : "border-transparent bg-transparent font-normal text-[#1a1a1a] hover:bg-[#f0eeeb]/70"
                }`}
              >
                <img src={tab.icon} alt="" className="h-5 w-5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Showcase Canvas */}
        <div className="relative aspect-[1.7971] w-full overflow-hidden rounded-[24px] bg-[#eeebe7]">
          <div className="absolute -top-[22px] -right-10 -bottom-[22px] -left-10">
            <img
              src={heroData.showcaseBg.src}
              alt={heroData.showcaseBg.alt}
              className="h-full w-full object-cover"
            />
          </div>

          {heroData.showcaseTabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <div
                key={tab.id}
                className={`absolute -bottom-[24px] left-1/2 aspect-[1.70323] w-[90%] -translate-x-1/2 overflow-hidden rounded-[8px] shadow-[0_20px_18px_-3px_rgba(0,0,0,0.09)] transition-all duration-400 min-[810px]:-bottom-[47px] ${
                  isSelected
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-3 opacity-0"
                }`}
              >
                <img
                  src={tab.image}
                  alt={tab.alt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Expandable Benefit Cards Strip */}
      <div className="w-full max-w-[1240px] px-5">
        {/* Desktop Accordion Row */}
        <div className="hidden w-full flex-nowrap items-center gap-2 rounded-[32px] bg-[#eeebe7] p-2 min-[1200px]:flex">
          {heroData.benefitCards.map((card) => {
            const isOpen = activeCardId === card.id;
            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveCardId(card.id)}
                onMouseEnter={() => setActiveCardId(card.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveCardId(card.id);
                  }
                }}
                style={{ flex: isOpen ? "1.7 0 0px" : "1 0 0px" }}
                className={`relative flex h-[420px] cursor-pointer items-center justify-between overflow-hidden rounded-[24px] p-2 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? "bg-white" : "bg-[#f8f6f4] hover:bg-[#fcfbfa]"
                }`}
              >
                <div className="flex h-[402px] min-w-[200px] flex-1 flex-col items-start justify-between p-6">
                  <div className="h-16 w-16 shrink-0">
                    <img
                      src={card.icon}
                      alt={card.iconAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex w-full flex-col items-start gap-1.5">
                    <h5 className="font-display text-[24px] font-medium leading-[1.2em] text-[#1a1a1a]">
                      {card.title}
                    </h5>
                    <p className="font-sans-jost text-[16px] font-normal leading-[1.4em] text-[#52525b]">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`relative h-[402px] overflow-hidden rounded-[16px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "max-w-[350px] flex-[1.3_0_0px] opacity-100"
                      : "w-0 max-w-0 flex-none opacity-0"
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Mobile Grid */}
        <div className="grid grid-cols-1 gap-2 rounded-[32px] bg-[#eeebe7] p-2 min-[810px]:grid-cols-2 min-[1200px]:hidden">
          {heroData.benefitCards.map((card, index) => (
            <div
              key={card.id}
              className={`flex flex-col justify-between overflow-hidden rounded-[24px] bg-white p-2 ${
                index === 2 ? "min-[810px]:col-span-2 min-[810px]:flex-row" : ""
              }`}
            >
              <div className="flex flex-1 flex-col items-start gap-4 px-4 py-6 min-[810px]:justify-between min-[810px]:p-6">
                <img
                  src={card.icon}
                  alt={card.iconAlt}
                  className="h-16 w-16 object-cover"
                />
                <div className="flex flex-col gap-1.5">
                  <h5 className="font-display text-[20px] font-medium leading-[1.2em] text-[#1a1a1a] min-[320px]:text-[23px] md:text-[24px]">
                    {card.title}
                  </h5>
                  <p className="font-sans-jost text-[16px] font-normal leading-[1.4em] text-[#52525b]">
                    {card.description}
                  </p>
                </div>
              </div>
              <div
                className={`overflow-hidden rounded-[16px] ${
                  index === 2
                    ? "h-[350px] w-full min-[810px]:h-[402px] min-[810px]:max-w-[350px] min-[810px]:flex-1"
                    : "h-[350px] w-full min-[810px]:h-[320px]"
                }`}
              >
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
