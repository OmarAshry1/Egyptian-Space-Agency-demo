import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight } from "lucide-react";
import "./CardMenu.css";

type CardMenuLink = {
  label: string;
  ariaLabel?: string;
  onClick?: () => void;
};

type CardMenuItem = {
  label: string;
  bgColor?: string;
  textColor?: string;
  links: CardMenuLink[];
};

type CardMenuProps = {
  items: CardMenuItem[];
  className?: string;
  ease?: string;
  baseColor?: string;
};

export default function CardMenu({ items, className = "", ease = "power3.out", baseColor = "#fff" }: CardMenuProps) {
  const navRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [isExpanded, setIsExpanded] = useState(true);

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    if (el) cardsRef.current[i] = el;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;
    gsap.set(navEl, { height: "auto", overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 30, opacity: 0 });
    const tl = gsap.timeline({ paused: true });
    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.35, ease, stagger: 0.07 });
    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;
    setIsExpanded(true);
    tl?.play(0);
    return () => tl?.kill();
  }, [ease, items]);

  return (
    <div className={`card-menu-container ${className}`}>
      <div ref={navRef} className={`card-menu ${isExpanded ? "open" : ""}`} style={{ backgroundColor: baseColor }}>
        <div className="card-menu-content" aria-hidden={!isExpanded}>
          {(items || []).slice(0, 3).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="menu-card"
              ref={setCardRef(idx)}
              style={{ backgroundColor: item.bgColor ?? "#0D0716", color: item.textColor ?? "#fff" }}
            >
              <div className="menu-card-label">{item.label}</div>
              <div className="menu-card-links">
                {item.links?.map((lnk, i) => (
                  <button
                    key={`${lnk.label}-${i}`}
                    className="menu-card-link"
                    aria-label={lnk.ariaLabel ?? lnk.label}
                    onClick={lnk.onClick}
                    type="button"
                  >
                    <ArrowUpRight className="menu-card-link-icon" aria-hidden="true" />
                    {lnk.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


