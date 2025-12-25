"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import gsap from "gsap";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";


const api_url ="https://zenquotes.io/api/today";

export default function Home() {
  const [quoteData, setQuoteData] = useState({
    q:"",
    a:"",
    h:""
  });
  const [giftOpen, setGiftOpen] = useState(false);

  const giftRef = useRef<HTMLImageElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const anim_speed = 0.4

  const gift_unopened_anim = gsap.timeline({
    repeat: -1,
    yoyo: true,
    repeatDelay: 0.3,
    paused: false
  });

  const gift_hover_anim = gsap.timeline({
      repeat: -1,
      yoyo: true,
      repeatDelay: 0.1,
      paused: true
    });
  
  
  useEffect(() => {
    gift_unopened_anim.to(giftRef.current, {
      scaleY: 0.9,
      scaleX: 1.05,
      y: 8,
      duration: anim_speed,
      ease: "power1.inOut"
    })
    .to(giftRef.current, {
      scaleY: 1,
      scaleX: 1,
      y: 0,
      duration: anim_speed,
      ease: "power1.inOut"
    },anim_speed);

    

    

    async function getApi()
  {
    const response = await fetch("/api/quote");
    const data = await response.json();
    
    setQuoteData({
      q: data[0].q,
      a: data[0].a,
      h: data[0].h
    });
  }

  getApi();
  audioRef.current?.play();
  }, []);

  const handleHoverIn = () => {
    gift_hover_anim.to(giftRef.current, {
      rotation: 5,
      duration: anim_speed,
      ease: "power1.inOut"
    })
    .to(giftRef.current, {
      rotation: -5,
      duration: anim_speed * 2,
      ease: "power1.inOut"
    },anim_speed)
    gift_hover_anim.play(0);
    gift_unopened_anim.pause(0);
  }

  const handleHoverOut = () => {
    gift_hover_anim.pause(0);
    gift_unopened_anim.play(0);
  }

  const handleGiftOpen = () => {
    setGiftOpen(true);
  }

  return (
    <div
    className="bg-red-800 bg-[url('/xmas-bg.png')] bg-cover bg-center min-h-screen flex flex-col items-center justify-center text-white p-4
    ">
      <Card className="min-w-[20rem] text-center">
        <CardHeader>
          <CardTitle>Merry Christmas Mom</CardTitle>
          <CardDescription>Thank you for always making it special</CardDescription>
        </CardHeader>

        <CardContent className="m-auto">
          {
            giftOpen ? 
            <div
            className="bg-[url('https://picsum.photos/id/14/800/1000')] bg-cover bg-center p-4 rounded-md
            bg-black/40 bg-blend-overlay">
              <blockquote
              className="mt-4 italic text-white">
                {quoteData.q}<br/><b>- {quoteData.a}</b>
              </blockquote>
            </div>
            :
            <div className="w-full" id="gift">

              <Image src="/gift.png" alt="christmas gift" width={100} height={100}
              className="m-auto" onClick={handleGiftOpen}
              ref={giftRef}
              onMouseEnter={handleHoverIn}
              onMouseLeave={handleHoverOut}
              />


            </div>
            
          }
          <audio ref={audioRef} src="/sounds/jschlatt_Happy_Holiday.mp3" preload="auto"/>
        
        </CardContent>

        <CardFooter>
          <span className="text-sm">Always and forever grateful to have you. Love, Chudi ❤️</span>
        </CardFooter>
      </Card>
    </div>
  );
}
