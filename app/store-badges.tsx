"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

type Store = {
  name: string;
  url: string;
  badge: string;
  badgeText: string;
};

// Set each URL to the verified BIDA listing when it is available.
const stores: readonly Store[] = [
  {
    name: "Google Play",
    url: "https://play.google.com/store/apps/details?id=com.payso.ofw",
    badge: "/assets/play-badge.webp",
    badgeText: "Get it on Google Play",
  },
  {
    name: "App Store",
    url: "",
    badge: "/assets/ios-badge.webp",
    badgeText: "Download on the App Store",
  },
];

const badgeClassName = "grid min-h-[44px] min-w-0 flex-1 cursor-pointer items-center rounded-[10px]";

export default function StoreBadges() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [activeStore, setActiveStore] = useState("");

  function openStoreDialog(storeName: string, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    // Commit the description before the dialog moves focus into the modal.
    flushSync(() => setActiveStore(storeName));
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div role="group" aria-label="Download BIDA" className="stores mt-[6cqw] flex gap-[3cqw] px-[.5cqw]">
        {stores.map((store) => {
          const badge = (
            // eslint-disable-next-line @next/next/no-img-element -- The supplied badges are already optimized WebP assets.
            <img
              className="h-auto w-full"
              src={store.badge}
              width={640}
              height={213}
              alt={store.badgeText}
              loading="lazy"
            />
          );

          return store.url ? (
            <a key={store.name} className={badgeClassName} href={store.url}>
              {badge}
            </a>
          ) : (
            <button
              key={store.name}
              className={badgeClassName}
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => openStoreDialog(store.name, event.currentTarget)}
            >
              {badge}
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="store-title"
        aria-describedby="store-message"
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        className="m-auto w-[min(85%,360px)] rounded-[18px] bg-white p-6 text-[#101444] backdrop:bg-[#080c32aa]"
      >
        <h2 id="store-title" className="text-[1.375rem] leading-[1.2] font-bold tracking-[-.045em]">
          Download BIDA
        </h2>
        <p id="store-message" className="mt-3.5 mb-5 leading-[1.5]">
          {activeStore && `The ${activeStore} link is coming soon. Ask the BIDA booth team for assistance.`}
        </p>
        <form method="dialog">
          <button type="submit" className="min-h-[44px] w-full cursor-pointer rounded-[10px] bg-[#292269] text-white">
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
