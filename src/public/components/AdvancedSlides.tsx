import { useEffect, useState, useRef } from 'react';

const getSlides = (percent: number) => {
  if (percent <= 25) {
    return [
      { title: "I start everything.", subtitle: "But I rarely finish." },
      { title: "My mind won't turn off.", subtitle: "I feel stuck in it." },
      { title: "I lose focus.", subtitle: "And I don't know how to get it back." },
      { title: "I'm overwhelmed.", subtitle: "I need structure that works." },
      { title: "I don't lack motivation.", subtitle: "I struggle to follow through." },
      { title: "I've handled chaos before.", subtitle: "Now I take control." },
    ];
  }

  return [
    { title: "My mind won't turn off.", subtitle: "I just need direction." },
    { title: "My mind is always on.", subtitle: "I just need to finish what I start." },
    { title: "I don't lack motivation.", subtitle: "I struggle to follow through." },
    { title: "I lose focus.", subtitle: "But I can bring it back." },
    { title: "I'm improving.", subtitle: "Now I refine the system." },
    { title: "I'm in control.", subtitle: "Now I optimize performance." },
  ];
};

interface AdvancedSlidesProps {
  percent?: number;
}

export default function AdvancedSlides({ percent = 16 }: AdvancedSlidesProps) {
  const slides = getSlides(percent);

  const [index, setIndex] = useState(0);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [phase, setPhase] = useState<'title' | 'subtitle' | 'pause'>('title');
  const [fade, setFade] = useState(true);
  const [cursor, setCursor] = useState(true);
  const startX = useRef(0);

  const current = slides[index];

  useEffect(() => {
    const blink = setInterval(() => setCursor((c) => !c), 500);
    return () => clearInterval(blink);
  }, []);

  const nextSlide = () => {
    setFade(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % slides.length);
      setTitle('');
      setSubtitle('');
      setPhase('title');
      setFade(true);
    }, 300);
  };

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'title') {
      if (title.length < current.title.length) {
        timeout = setTimeout(() => {
          setTitle(current.title.slice(0, title.length + 1));
        }, 40);
      } else {
        timeout = setTimeout(() => setPhase('subtitle'), 300);
      }
    }

    if (phase === 'subtitle') {
      if (subtitle.length < current.subtitle.length) {
        timeout = setTimeout(() => {
          setSubtitle(current.subtitle.slice(0, subtitle.length + 1));
        }, 20);
      } else {
        timeout = setTimeout(() => setPhase('pause'), 1500);
      }
    }

    if (phase === 'pause') {
      timeout = setTimeout(() => nextSlide(), 1200);
    }

    return () => clearTimeout(timeout);
  }, [title, subtitle, phase, index]);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev - 1 + slides.length) % slides.length);
        setTitle('');
        setSubtitle('');
        setPhase('title');
        setFade(true);
      }, 300);
    }
  };

  return (
    <div
      className={`transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
        {title}
        <span className={`text-white/50 ${cursor ? 'opacity-100' : 'opacity-0'}`}>|</span>
      </h1>

      <p className={`mt-6 text-3xl md:text-4xl font-medium text-white/90 leading-tight transition-opacity duration-700 ${subtitle.length > 0 ? 'opacity-100' : 'opacity-0'}`}>
        {subtitle}
      </p>

      <div className="flex gap-2 mt-8">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-px rounded-full transition-all duration-500 ${
              i === index ? 'w-8 bg-[#1CA7A8]' : 'w-2 bg-white/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
