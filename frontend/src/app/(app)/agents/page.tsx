"use client";

import {useState, useEffect} from "react";
import AgentPlatform from "@/components/agents/AgentPlatform";
import { AiAgent } from "@/lib/mock";
import { div } from "framer-motion/client";
import { checkPrime } from "crypto";
import { Ghost } from "lucide-react";

const place = [
  "xl:col-start-3 xl:col-span-3 xl:row-start-1", 
  "xl:col-start-2 xl:col-span-1 xl:row-start-2", 
  "xl:col-start-6 xl:col-span-3 xl:row-start-2", 
  "xl:col-start-1 xl:col-span-1 xl:row-start-3", 
  "xl:col-start-9 xl:col-span-1 xl:row-start-3", 
]

export default function AgentPage(){
    return(
        <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
              <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
              <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
              <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
           </div>

           <div className="relative z-10 space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {AiAgent
                .map((AiAgent,i) => (
                    <div key={i} className={place[i] ?? "xl:col-span-4"}>
                    <AgentPlatform agent={AiAgent.agent} progress={AiAgent.progress} icon={Ghost} activity={AiAgent.activity} tone="danger"/>
                    </div>
                ))
                }
            </div>
           </div>
        </div>
    )
}