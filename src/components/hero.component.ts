
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="relative w-full h-screen overflow-hidden flex flex-col justify-end pb-12 md:pb-24">
      
      <!-- Background Image Layer -->
      <div class="absolute inset-0 z-0 bg-black">
        <img 
          src="https://images.unsplash.com/photo-1486718448742-166222eb5dcc?q=80&w=2000&auto=format&fit=crop" 
          class="w-full h-full object-cover animate-cinematic opacity-0" 
          alt="Brutalist Architecture Detail"
        >
        <!-- Overlays -->
        <div class="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-80"></div>
        <div class="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
      </div>

      <!-- Floating Data Points -->
      <div class="absolute top-32 right-6 md:right-12 z-20 flex flex-col items-end gap-2 animate-slide-up [animation-delay:2.5s] opacity-0 fill-mode-forwards">
        <div class="px-4 py-2 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span class="text-xs font-mono tracking-wider uppercase text-white/90">Live: Tokyo Project</span>
        </div>
      </div>

      <div class="relative z-10 w-full max-w-[90rem] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        
        <!-- Left Column: Primary Headline -->
        <div class="md:col-span-7 relative">
          <!-- Decorative Label -->
          <div class="flex items-center gap-3 mb-6 animate-slide-up [animation-delay:1.2s] opacity-0 fill-mode-forwards">
            <span class="h-[1px] w-8 bg-white/60"></span>
            <span class="text-xs font-mono uppercase tracking-widest text-white/80">Est. 2024</span>
          </div>

          <h1 class="font-bricolage font-bold text-white leading-[0.85] tracking-tight">
            <span class="block text-[15vw] md:text-[9rem] lg:text-[11rem] animate-slide-up [animation-delay:1.4s] opacity-0 fill-mode-forwards mix-blend-normal text-white drop-shadow-2xl">VOID</span>
            <div class="flex items-baseline gap-4 md:gap-8 -mt-2 md:-mt-8 animate-slide-up [animation-delay:1.6s] opacity-0 fill-mode-forwards">
              <span class="text-[15vw] md:text-[9rem] lg:text-[11rem] font-serif italic font-thin text-white/60">&</span>
              <span class="text-[15vw] md:text-[9rem] lg:text-[11rem] text-white drop-shadow-2xl">MASS</span>
            </div>
          </h1>
        </div>

        <!-- Right Column: Description -->
        <div class="md:col-span-4 md:col-start-9 flex flex-col justify-end pb-4 md:pb-8">
          <!-- Glass Card -->
          <div class="relative overflow-hidden bg-neutral-950/60 backdrop-blur-2xl border border-white/10 p-8 rounded-2xl shadow-2xl animate-slide-up [animation-delay:1.8s] opacity-0 fill-mode-forwards ring-1 ring-white/5">
            
            <!-- Shimmer Overlay -->
            <div class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent z-0 pointer-events-none animate-shimmer-effect"></div>

            <div class="relative z-10">
              <p class="text-lg md:text-xl text-white font-light leading-relaxed mb-8 antialiased drop-shadow-md">
                We sculpt the negative space. A reductionist approach to modern living that prioritizes light, silence, and raw materiality.
              </p>
              
              <div class="flex flex-col gap-6">
                <div class="grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
                  <div>
                    <span class="block text-[10px] uppercase tracking-widest text-white/50 mb-1">Projects</span>
                    <span class="text-2xl font-bricolage text-white">42</span>
                  </div>
                  <div>
                    <span class="block text-[10px] uppercase tracking-widest text-white/50 mb-1">Awards</span>
                    <span class="text-2xl font-bricolage text-white">18</span>
                  </div>
                </div>

                <a href="#projects" class="group flex items-center justify-between w-full p-1 border-b border-white/30 hover:border-white transition-colors pb-2">
                  <span class="text-sm font-medium tracking-wide text-white">Explore Portfolio</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-slide-up [animation-delay:2.2s] opacity-0 fill-mode-forwards">
        <span class="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
        <div class="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </header>
  `
})
export class HeroComponent {}
