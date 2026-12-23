"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Observer } from "gsap/Observer";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin, Observer);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const PANEL_COUNT = 12;

interface SpinningPhotoRingProps {
  items?: ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never })[];
}

const DEFAULT_ITEMS: NonNullable<SpinningPhotoRingProps["items"]> = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211988-8hv705v1.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211990-dxb3ypa0.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211991-b0gn4t85.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211991-tweb71zh.jpg" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NjvJ1Yq1LSyA9R259uJl1USIa5/uploaded-1797968211992-td6j64e3.jpg" },
];

const SpinningPhotoRing = ({ items = DEFAULT_ITEMS }: SpinningPhotoRingProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const wrapRef = useRef<HTMLDivElement>(null);

  const panels = Array.from({ length: PANEL_COUNT }, (_, index) => {
    const offset = Math.floor(index / 2) * 3 + (index % 2 === 0 ? 0 : 2);
    return Array.from({ length: index % 2 === 0 ? 2 : 1 }, (_, itemIndex) => items[(offset + itemIndex) % items.length]);
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let ctx: gsap.Context | undefined;
    let lastWidth = window.innerWidth;
    let timer: ReturnType<typeof setTimeout>;

    const create = () =>
      gsap.context(() => {
        const radius = window.innerWidth * 0.45;
        const panelEls = Array.from(wrap.children) as HTMLElement[];
        const content = wrap.querySelectorAll("[data-content]");
        const proxy = document.createElement("div");
        const wrapProgress = gsap.utils.wrap(0, 1);
        const dragDistance = window.innerWidth * 3;
        let startProgress = 0;

        panelEls.forEach((panel) => (panel.style.transformOrigin = `50% 50% ${-radius}px`));

        const spin = gsap.fromTo(
          panelEls,
          { rotationY: (index) => (index * 360) / panelEls.length },
          { rotationY: "-=360", duration: 30, ease: "none", repeat: -1 }
        );
        spin.progress(1000);

        const [draggable] = Draggable.create(proxy, {
          trigger: wrap,
          type: "x",
          inertia: true,
          allowNativeTouchScrolling: true,
          onPress() {
            gsap.to(content, { clipPath: "inset(5%)", duration: 0.3, ease: "power4.out", overwrite: "auto" });
            gsap.killTweensOf(spin);
            spin.timeScale(0);
            startProgress = spin.progress();
          },
          onDrag() {
            spin.progress(wrapProgress(startProgress + (this.startX - this.x) / dragDistance));
          },
          onThrowUpdate() {
            spin.progress(wrapProgress(startProgress + (this.startX - this.x) / dragDistance));
          },
          onRelease() {
            if (!this.tween || !this.tween.isActive()) gsap.to(spin, { timeScale: 1, duration: 0.1 });
            gsap.to(content, { clipPath: "inset(0%)", duration: 0.5, ease: "power4.out", overwrite: "auto" });
          },
          onThrowComplete() {
            gsap.to(spin, { timeScale: 1, duration: 0.1 });
          },
        });

        gsap.set(wrap, { rotation: 5 });

        let isInView = true;
        const io = new IntersectionObserver(([entry]) => {
          isInView = entry.isIntersecting;
        });
        io.observe(wrap);

        let settleTween: gsap.core.Tween | null = null;

        const observer = Observer.create({
          target: window,
          type: "wheel,scroll,touch",
          onChangeY: (self) => {
            if (!isInView) return;
            const velocity = gsap.utils.clamp(-60, 60, self.velocityY * 0.005);
            spin.timeScale(velocity);
            const settle = { value: velocity };
            settleTween?.kill();
            settleTween = gsap.to(settle, {
              value: velocity < 0 ? -1 : 1,
              duration: 1.2,
              overwrite: "auto",
              onUpdate: () => {
                spin.timeScale(settle.value);
              },
            });
          },
        });

        return () => {
          io.disconnect();
          settleTween?.kill();
          draggable.kill();
          observer.kill();
        };
      }, wrap);

    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        ctx?.revert();
        ctx = create();
      }, 200);
    };

    ctx = create();
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      ctx?.revert();
    };
  }, [items.length]);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] flex min-h-[85vh] md:min-h-[95vh] w-[calc(100vw-var(--sbw,0px))] max-w-none items-center justify-center overflow-hidden py-16">
      <div
        ref={wrapRef}
        className="relative z-10 mx-auto flex h-[52vw] min-h-[420px] max-h-[750px] w-[85vw] items-center justify-center text-[1.1vw] perspective-[85vw] transform-3d"
      >
        {panels.map((panel, index) => (
          <div
            key={index}
            className={cn("absolute z-0 flex h-[38em] w-[13.5em] flex-none flex-col items-stretch", index % 2 === 0 ? "justify-between" : "justify-center")}
          >
            {panel.map((item, itemIndex) => (
              <div key={itemIndex} data-content className="relative aspect-square w-full overflow-hidden rounded-xl border border-white/20 shadow-2xl">
                {item.videoSrc ? (
                  <video src={item.videoSrc} className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline />
                ) : (
                  <img src={item.imageSrc} alt="Diving Cuajiniquil" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpinningPhotoRing;
