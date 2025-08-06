

"use client";
import { CardCarousel } from "@/components/ui/card-carousel"

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  Sparkles,
  Map,
  Landmark,
  Mountain,
  Send,
  ArrowDown,
} from 'lucide-react';

import HeroVideoDialog from "@/components/magicui/hero-video-dialog";
import FlipLink from "@/components/ui/text-effect-flipper"
import { useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"


const Globe = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: mountRef.current, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);

        const group = new THREE.Group();
        scene.add(group);

        const globeGeometry = new THREE.SphereGeometry(2, 64, 64);
        const globeMaterial = new THREE.MeshBasicMaterial({ color: 0xF97316, wireframe: true, transparent: true, opacity: 0.15 });
        const globe = new THREE.Mesh(globeGeometry, globeMaterial);
        group.add(globe);

        const pointsMaterial = new THREE.PointsMaterial({ color: 0xFB923C, size: 0.02 });
        const pointsGeometry = new THREE.SphereGeometry(2.01, 64, 64);
        const points = new THREE.Points(pointsGeometry, pointsMaterial);
        group.add(points);

        camera.position.z = 5;

       
        let mouseX = 0, mouseY = 0;
        const handleMouseMove = (event:MouseEvent) => {
            mouseX = (event.clientX - window.innerWidth / 2) / 400;
            mouseY = (event.clientY - window.innerHeight / 2) / 400;
        };
        document.addEventListener('mousemove', handleMouseMove);

   
        const animate = () => {
            requestAnimationFrame(animate);
            group.rotation.y += 0.0001; // Base rotation
            group.rotation.y += (mouseX - group.rotation.y) * 0.05;
            group.rotation.x += (-mouseY - group.rotation.x) * 0.05;
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
        window.addEventListener('resize', handleResize);

       
        return () => {
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return <canvas ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }} />;
};



const Hero = () => {

  const router=useRouter();
  const {user}=useUser();


  const onSend =()=>{
    if(!user){
      router.push('/sign-in')
      return;

    }
  }

  const suggestionButtons = [
    {
      icon: <Sparkles className="h-4 w-4 text-blue-500" />,
      text: 'Create New Trip',
    },
    {
      icon: <Map className="h-4 w-4 text-green-500" />,
      text: 'Inspire me where to go',
    },
    {
      icon: <Landmark className="h-4 w-4 text-yellow-500" />,
      text: 'Discover Hidden gems',
    },
    {
      icon: <Mountain className="h-4 w-4 text-purple-500" />,
      text: 'Adventure Destination',
    },
  ];

  const images = [
    { src: "/travel2.jpg", alt: "Image 1" },
    { src: "/travel3.jpg", alt: "Image 2" },
    { src: "/travel4.jpg", alt: "Image 3" },
    { src: "/travel5.jpg", alt: "Image 4" },
    { src: "/travel6.jpg", alt: "Image 5" },
  ];

  return (
    <div className="relative flex w-full flex-col items-center bg-white px-4 pt-16 pb-12 sm:px-6 lg:px-8 justify-center min-h-screen">
      <Globe />
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Main Heading */}
        
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl whitespace-normal md:whitespace-nowrap ">
          Hey, I'm your personal{' '}
          <span className="text-orange-500">Trip Planner</span>
        </h1>

        {/* Subheading */}
        <p className="mt-1 max-w-2xl text-lg text-teal-900 sm:text-xl whitespace-normal md:whitespace-nowrap">
          Tell me what you want, and I'll handle the rest: Flights, Hotels,
          trip Planner - all in seconds
        </p>

        {/* Input Form Area */}
        <div className="relative mt-10 w-full max-w-2xl">
          <textarea
            rows={3}
            placeholder="Create a trip for Paris from New york"
            className="w-full rounded-2xl border border-gray-300 bg-white/70 p-5 pr-20 text-base shadow-lg backdrop-blur-sm placeholder:text-gray-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
          />
          <button
            onClick={()=>onSend()}
            type="button"
            className="group absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-orange-500 transition-all duration-300 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/50"
            aria-label="Submit trip plan"
          >
            <Send className="h-6 w-6 text-white transition-transform duration-300 group-hover:rotate-45" />
          </button>
        </div>

        {/* Suggestion Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {suggestionButtons.map((button, index) => (
            <button
              key={index}
              className="flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm backdrop-blur-sm transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400/50"
            >
              {button.icon}
              <span>{button.text}</span>
            </button>
          ))}
        </div>

        {/* "How it works" Link */}
        <div className="mt-16 flex cursor-pointer flex-col items-center gap-1 text-black transition-colors ">
          <span className="text-sm">Not Sure where to start?</span>
          <div className="flex items-center gap-1">
            <span className="font-bold">See how it works</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
          </div>


          

          <div className="mt-40 w-full max-w-xl">
            <HeroVideoDialog
                className="block dark:hidden"
                videoSrc="https://youtu.be/sXRDL-EPtrM"
                thumbnailSrc="https://placehold.co/1280x720/F97316/FFFFFF?text=How+It+Works"
                thumbnailAlt="How It Works Video Thumbnail"
            />
        </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;