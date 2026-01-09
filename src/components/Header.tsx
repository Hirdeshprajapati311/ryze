import { Link } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

type Path = {
  name: string;
  path: string;
}

const paths: Path[] = [
  { name: "Ryze", path: "/" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" }
]

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const shrinkAnimation = gsap.to(headerRef.current, {
      height: 64,
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(255, 255, 255, 0)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      duration: 0.3,
      ease: "power2.out",
      paused: true 
    });

    gsap.to(logoRef.current, {
      fontSize: '1.5rem',
      x: -8,
      duration: 0.3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "+=100",
        scrub: true, 
        onUpdate: (self) => {
          const progress = self.progress;
          shrinkAnimation.progress(progress);

          gsap.set(buttonRef.current, {
            fontSize: `${1 - (progress * 0.125)}rem`,
            scale: 1 - (progress * 0.05),
            x: progress * 8
          });
        }
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="w-full sticky top-0 z-50 flex items-center justify-center"
      style={{
        height: '80px',
        backgroundColor: 'transparent',
        backdropFilter: 'none'
      }}
    >
      <nav className='grid grid-cols-2 md:grid-cols-3 items-center w-full px-4'>
        <div className='justify-self-start  ml:4 md:ml-10'>
          <Link
            ref={logoRef}
            to='/'
            className='font-falling-sky text-[2.75rem] font-bold'
            
          >
            Ryze
          </Link>
        </div>

        <div className='justify-self-center hidden md:flex gap-6'>
          {paths.slice(1).map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className='hover:text-gray-400 font-chili-pepper transition-colors duration-200'
              activeProps={{ className: 'text-gray-500' }}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className='justify-self-end md:mr-10'>
          <button
            ref={buttonRef}
            className='bg-black hover:bg-black/80 text-white px-4 py-2 rounded-sm cursor-pointer  text-[1rem] transition-colors'
          >
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}