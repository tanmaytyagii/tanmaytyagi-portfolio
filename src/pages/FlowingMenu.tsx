import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import './FlowingMenu.css';
import { useMediaQuery } from '@/hooks/use-media-query';

interface SkillItem {
  name: string;
  url: string;
}

interface MenuItemData {
  link: string;
  text: string;
  items: SkillItem[];
}

const FlowingMenu: React.FC<{ items: MenuItemData[], speed?: number, marqueeBgColor?: string }> = ({
  items, speed = 10, marqueeBgColor = "#000"
}) => {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  if (reducedMotion) {
    return <div className="divide-y divide-black/20 px-6 md:px-16">
      {items.map(group => <div key={group.text} className="py-4">
        <h3 className="font-sans font-bold">{group.text}</h3>
        <p>{group.items.map(skill => skill.name).join(" · ")}</p>
      </div>)}
    </div>;
  }
  return (
    <nav className="menu">
      {items.map((item, idx) => (
        <MenuItem key={idx} {...item} speed={speed} marqueeBgColor={marqueeBgColor} isFirst={idx === 0} />
      ))}
    </nav>
  );
};

const MenuItem: React.FC<MenuItemData & { speed: number; marqueeBgColor: string; isFirst: boolean }> = ({
  link, text, items, speed, marqueeBgColor, isFirst
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const [repetitions, setRepetitions] = useState(2);
  
  // Local state: Only affects THIS specific menu item
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const inner = marqueeInnerRef.current;
    const row = itemRef.current;
    const part = inner?.querySelector<HTMLElement>('.marquee__part');
    if (!row || !part) return;
    let tween: gsap.core.Tween;
    let inView = false;
    const sync = () => {
      const hovered = window.matchMedia('(hover: hover)').matches && row.matches(':hover');
      tween?.paused(!inView || (!isOpen && !hovered));
    };
    const measure = () => {
      const width = part.offsetWidth;
      if (!width) return;
      setRepetitions(Math.ceil(row.clientWidth / width) + 2);
      tween?.kill();
      tween = gsap.fromTo(inner, { x: 0 }, { x: -width, duration: width * speed / 200, ease: 'none', repeat: -1, paused: true });
      sync();
    };
    let frame = 0;
    const sizes = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    sizes.observe(part);
    sizes.observe(row);
    const visibility = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    visibility.observe(row);
    row.addEventListener('pointerenter', sync);
    row.addEventListener('pointerleave', sync);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      tween?.kill();
      row.removeEventListener('pointerenter', sync);
      row.removeEventListener('pointerleave', sync);
    };
  }, [items, isOpen, speed]);

  // 1. Handle clicking the TEXT (Opens the menu)
  const handleTextClick = (e: React.MouseEvent) => {
    e.preventDefault(); 
    setIsOpen(!isOpen); 
  };

  // 2. Handle clicking the MARQUEE (Closes the menu)
  const handleMarqueeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); 
    setIsOpen(false);
  };

  return (
    <div 
      className={`menu__item ${isOpen ? 'is-open' : ''}`} 
      ref={itemRef} 
      style={{ borderTop: isFirst ? 'none' : '1px solid black' }}
    >
      <a 
        className="menu__item-link" 
        href={link}
        onClick={handleTextClick}
      >
        {/* Main Text */}
        <span className="menu__item-text">{text}</span>
        
        {/* 45 Degree Arrow Icon */}
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="menu__item-arrow"
        >
          <line x1="7" y1="17" x2="17" y2="7"></line>
          <polyline points="7 7 17 7 17 17"></polyline>
        </svg>
      </a>
      
      {/* The scrolling banner */}
      <div 
        className="marquee" 
        style={{ backgroundColor: marqueeBgColor }}
        onClick={handleMarqueeClick} 
      >
        <div className="marquee__inner" ref={marqueeInnerRef}>
          {[...Array(repetitions)].map((_, i) => (
            <div className="marquee__part" key={i} aria-hidden={i > 0}>
              {items.map((skill, idx) => (
                <div key={idx} className="marquee__icon-box">
                  <img src={skill.url} alt="" width={40} height={40} className="marquee__icon" />
                  <span className="marquee__text">{skill.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlowingMenu;