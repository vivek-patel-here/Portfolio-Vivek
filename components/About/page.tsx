import React, { useContext, useRef } from 'react'
import StoreContext from '@/context/contextStore'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";


function DraggableCardDemo() {
  const items = [
    {
      title: "Data",
      image:"/image3.png",
      className: "absolute top-10 left-[20%] rotate-[-5deg]",
    },
    {
      title: "Software",
      image:"/image2.png",
      className: "absolute top-40 left-[25%] rotate-[-7deg]",
    },
     {
      title: "Programming",
      image:"/image4.png",
      className: "absolute top-5 left-[40%] rotate-[8deg]",
    },
    {
        title: "Workspace",
        image:"/image5.png",
       className: "absolute top-32 left-[55%] rotate-[10deg]",
    },
    {
        title: "SP L1 @Infosys",
        image:"/image7.png",
        className: "absolute top-20 right-[35%] rotate-[2deg]",
    },
    {
        title: "NSUT ❤️",
        image:"/image6.png",
        className: "absolute top-24 left-[45%] rotate-[-7deg]",
    },
    {
        title: "Developer",
        image:"/Image8.png",
        className: "absolute top-8 left-[30%] rotate-[4deg]",
    },
  ];
  return (
    <DraggableCardContainer className="relative md:flex h-full flex-1 items-center justify-center overflow-clip hidden">
      <p className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-2xl font-black text-neutral-400 md:text-4xl dark:text-neutral-800">
        Building ideas into scalable digital experiences.
      </p>
      {items.map((item) => (
        <DraggableCardBody key={item.title} className={item.className}>
          <img
            src={item.image}
            alt={item.title}
            className="pointer-events-none relative z-10 h-70 w-70 object-cover"
          />
          <h3 className="mt-4 text-center text-2xl font-bold text-neutral-700 dark:text-neutral-300">
            {item.title}
          </h3>
        </DraggableCardBody>
      ))}
    </DraggableCardContainer>
  );
}




function About() {

    const context = useContext(StoreContext);
    if (!context) return null;

    const ref1 = useRef<HTMLDivElement | null>(null);
    const ref2 = useRef<HTMLDivElement | null>(null);
    const ref3 = useRef<HTMLDivElement | null>(null);
    const ref4 = useRef<HTMLDivElement | null>(null);
    const ref5 = useRef<HTMLDivElement | null>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: context.aboutRef.current ?? undefined,
                start: "top center",
                end: "bottom center",
                scrub: 1
            }
        })

        tl
            .from(ref1.current, {
                x: "-100px",
                opacity: 0
            })
            .from(ref2.current, {
                opacity: 0,
                x:"100px"
            })
            .from(ref3.current, {
                opacity: 0,
                x: "-100px"
            })
            .from(ref4.current, {
                opacity: 0,
                x: "100px"
            })
            .from(ref5.current, {
                opacity: 0,
                x: "-100px",
            })
    }, { scope: context.aboutRef ?? undefined })

    return (
        <div className='h-fit min-h-screen w-screen bg-light flex items-center justify-around py-5 flex-col gap-5' ref={context.aboutRef}>
            <h1 className='text-5xl w-9/10 text-dark '>A little bit about me</h1>
            <div className='h-[80vh] w-9/10 flex rounded-2xl gap-10 '>
                <div className='w-full md:w-4/10 flex flex-col justify-around text-justify'>
                    <p ref={ref1}>
                        I am a Computer Science undergraduate at <span className='font-semibold'>Netaji Subhas University of Technology (NSUT), Delhi</span>, passionate about building scalable, efficient, and user-centric software applications. My primary interests lie in full-stack development, software engineering, and designing solutions to real-world problems.
                    </p>

                    <p ref={ref2}>
                        I have hands-on experience with technologies including <span className='font-semibold'>React, Next.js, Node.js, NestJS, Express.js, MongoDB, SQL, and PostgreSQL.</span> I enjoy working across the development lifecycle, from designing intuitive user interfaces to building robust backend systems and integrating databases.
                    </p>

                    <p ref={ref3}>
                        Beyond development, I have a strong foundation in <span className='font-semibold'>Data Structures and Algorithms, Object-Oriented Programming, and problem-solving.</span> I am particularly interested in system design, clean architecture, writing maintainable code, and understanding how scalable software systems work.
                    </p>

                    <p ref={ref4}>
                        I am proud to have been selected for the <span className='font-semibold'>Specialist Programmer L1 (SP L1) role at Infosys</span>, a milestone that reflects my commitment to strengthening my technical and problem-solving abilities.
                    </p>

                    <p ref={ref5}>
                        I continuously strive to learn new technologies, take on challenging engineering problems, and build impactful products while growing as a software engineer.
                    </p>
                    
                </div>
                <DraggableCardDemo />
            </div>

        </div>
    )
}

export default About