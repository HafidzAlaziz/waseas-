
import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, NgOptimizedImage],
  template: `
    <section id="projects" class="bg-[#fdfdfd] text-neutral-900 py-24 md:py-32 relative overflow-hidden">
      <!-- Section Number -->
      <div class="absolute top-12 left-6 md:left-12 z-0 opacity-[0.05] font-bricolage font-bold text-[8rem] md:text-[12rem] leading-none text-black pointer-events-none select-none">
        VOL. II
      </div>

      <!-- Dot Pattern -->
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none" style="background-image: radial-gradient(#000 1px, transparent 1px); background-size: 32px 32px;"></div>

      <div class="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8" appScrollReveal>
          <div>
            <span class="text-xs uppercase tracking-[0.3em] text-neutral-400 font-medium mb-4 block">Selected Works</span>
            <h2 class="text-5xl md:text-7xl leading-[0.95] tracking-tighter font-bricolage font-light text-neutral-900">
              Defined <br>
              <span class="text-neutral-300 font-bricolage font-light">Horizons.</span>
            </h2>
          </div>
          
          <div class="flex gap-8 items-baseline border-b border-neutral-100 pb-2">
            <button class="text-2xl md:text-3xl text-neutral-900 font-bricolage font-light border-b-2 border-black pb-1">Private</button>
            <button class="text-2xl md:text-3xl hover:text-neutral-500 transition-colors font-light text-neutral-300 font-bricolage pb-1">Public</button>
            <button class="text-2xl md:text-3xl text-neutral-300 hover:text-neutral-500 transition-colors font-bricolage font-light pb-1">Experimental</button>
          </div>
        </div>

        <!-- Project Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- Card 1 -->
          <div class="group relative h-[520px] w-full bg-[#151515] rounded-[32px] overflow-hidden flex flex-col justify-between p-8 transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl" appScrollReveal>
            <div class="absolute top-0 right-0 p-6 opacity-40 z-20 group-hover:opacity-100 transition-opacity">
              <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
              </div>
            </div>
            <div class="absolute inset-0 w-full h-full">
              <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt="Modern Villa">
              <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"></div>
            </div>
            <div class="mt-auto relative z-10">
              <h3 class="text-white text-3xl tracking-tight leading-none mb-4 font-bricolage font-light">Casa Nocturna</h3>
              <div class="flex justify-between items-center text-white/90 border-t border-white/10 pt-5">
                <span class="text-xl font-serif italic">Finalized</span>
                <span class="text-xs tracking-wide uppercase text-white/50">Mexico City</span>
              </div>
            </div>
          </div>

          <!-- Card 2 -->
          <div class="group relative h-[520px] w-full bg-[#151515] rounded-[32px] overflow-hidden flex flex-col justify-between p-8 transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl" appScrollReveal style="transition-delay: 100ms;">
            <div class="absolute top-0 right-0 p-6 opacity-40 z-20 group-hover:opacity-100 transition-opacity">
              <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
              </div>
            </div>
            <div class="absolute inset-0 w-full h-full">
              <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90" alt="Glass Tower">
              <div class="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
              <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"></div>
            </div>
            <div class="mt-auto relative z-10">
              <h3 class="text-white text-3xl tracking-tight leading-none mb-4 font-bricolage font-light">Vertex HQ</h3>
              <div class="flex justify-between items-center text-white/90 border-t border-white/10 pt-5">
                <span class="text-xl font-serif italic">Developing</span>
                <span class="text-xs tracking-wide uppercase text-white/50">Singapore</span>
              </div>
            </div>
          </div>

          <!-- Card 3 -->
          <div class="group relative h-[520px] w-full bg-[#151515] rounded-[32px] overflow-hidden flex flex-col justify-between p-8 transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl" appScrollReveal style="transition-delay: 200ms;">
            <div class="absolute top-0 right-0 p-6 opacity-40 z-20 group-hover:opacity-100 transition-opacity">
               <div class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm text-white">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
              </div>
            </div>
            <div class="absolute inset-0 w-full h-full">
              <img src="https://images.unsplash.com/photo-1623631484725-fef2691be5a7?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" alt="Zen Garden">
              <div class="absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"></div>
            </div>
            <div class="mt-auto relative z-10">
              <h3 class="text-white text-3xl tracking-tight leading-none mb-4 font-bricolage font-light">Lotus Gallery</h3>
              <div class="flex justify-between items-center text-white/90 border-t border-white/10 pt-5">
                <span class="text-xl font-serif italic">Awarded</span>
                <span class="text-xs tracking-wide uppercase text-white/50">Bangkok</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-16 flex justify-center" appScrollReveal style="transition-delay: 300ms;">
          <button class="group flex items-center gap-3 px-8 py-4 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-all shadow-lg hover:shadow-xl">
            <span class="font-medium tracking-wide">Explore All Projects</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </section>
  `
})
export class ProjectsComponent {}
