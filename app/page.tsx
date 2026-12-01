/* eslint-disable @next/next/no-img-element -- Serve the supplied optimized WebP artwork at its original quality. */

import { preload } from "react-dom";
import StoreBadges from "./store-badges";

const features = [
  {
    icon: "/assets/feature-receiving.webp",
    title: "Receiving account",
    description: "Apply for a Hong Kong receiving account, subject to eligibility.",
  },
  {
    icon: "/assets/feature-exchange.webp",
    title: "Exchange",
    description: "Convert funds between supported currencies.",
  },
  {
    icon: "/assets/feature-transfer.webp",
    title: "Transfer",
    description: "Send funds to supported recipients.",
  },
];

export default function Home() {
  preload("/assets/hk-sunset.webp", { as: "image", fetchPriority: "high" });

  return (
    <main className="mx-auto max-w-[480px] [container-type:inline-size]">
      <section className="hero text-white" aria-labelledby="headline">
        <img
          className="brand h-auto w-[18cqw]"
          src="/assets/brand.webp"
          width={320}
          height={150}
          alt="BIDA"
        />
        <span className="sr-only">
          Hong Kong · <time dateTime="2026-12-06">06 December 2026</time>
        </span>
        <h1 id="headline" lang="fil" className="mt-[12cqw] w-[59cqw]">
          <img
            className="h-auto w-auto"
            src="/assets/kasama-transparent.webp"
            width={1200}
            height={499}
            alt="Kasama mo, saan ka man."
          />
        </h1>
        <p className="intro mt-[2.6cqw] w-[64cqw] pl-[2.3cqw] leading-[1.36]">
          Meet BIDA — designed around everyday financial needs of Filipinos abroad.
        </p>
        <StoreBadges />
      </section>

      <section className="features" aria-labelledby="features-title">
        <header className="px-5 py-[18px] text-white">
          <h2 id="features-title" className="text-[1.375rem] leading-[1.2] font-bold tracking-[-.045em]">
            What you can do with BIDA
          </h2>
          <span className="mt-2 inline-block rounded-full border border-white px-2.5 py-[3px] text-[.7rem] font-[650]">
            Coming Soon
          </span>
        </header>
        <ul role="list" className="divide-y divide-[#d1cddd] rounded-t-[20px] bg-white px-[17px]">
          {features.map(({ icon, title, description }) => (
            <li key={title} className="flex items-center gap-3.5 py-[15px]">
              <img
                className="h-auto w-[38px]"
                src={icon}
                width={152}
                height={140}
                alt=""
                loading="lazy"
              />
              <div>
                <h3 className="text-[.9rem] font-bold tracking-[-.035em]">{title}</h3>
                <p className="mt-[3px] text-[.78rem] leading-[1.45]">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="px-3.5 pt-[18px] pb-[max(28px,env(safe-area-inset-bottom))] text-center text-[.78rem] leading-[1.45]">
        Need assistance? Ask the BIDA booth team.
      </footer>
    </main>
  );
}
