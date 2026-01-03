
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-careers',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="careers" class="bg-neutral-950 border-t border-white/5 py-24 px-6 relative">
      <div class="w-full max-w-7xl mx-auto relative z-10">
        
        <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8" appScrollReveal>
          <div>
            <span class="text-xs uppercase tracking-[0.3em] text-neutral-400 font-medium mb-4 block">Opportunities</span>
            <h2 class="text-5xl md:text-6xl leading-[0.95] tracking-tighter font-bricolage font-light text-white">
              Shape the <br>
              <span class="text-white/50 font-bricolage font-light">Skyline.</span>
            </h2>
          </div>
          <p class="text-white/60 text-lg max-w-md font-light border-l border-white/10 pl-6">
            We are searching for minds that refuse to accept the standard geometry of today.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          <!-- Job List -->
          <div class="lg:col-span-8 flex flex-col gap-3">
            <!-- Job 1 -->
            <div class="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all duration-300 cursor-pointer" appScrollReveal>
              <div class="col-span-1 md:col-span-6 flex items-center gap-5">
                <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>
                </div>
                <div>
                  <h4 class="text-lg text-white font-bricolage font-normal group-hover:translate-x-1 transition-transform">Design Principal</h4>
                  <div class="flex items-center gap-3 mt-1 text-sm text-white/40">
                    <span class="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> London</span>
                    <span class="w-1 h-1 rounded-full bg-white/20"></span>
                    <span>Creative</span>
                  </div>
                </div>
              </div>
              <div class="col-span-1 md:col-span-4 flex flex-wrap gap-2">
                <span class="px-3 py-1 rounded-full border border-white/10 text-[11px] uppercase tracking-wider text-white/60 bg-white/5">Full-time</span>
              </div>
              <div class="col-span-1 md:col-span-2 flex justify-end">
                <button class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </div>

            <!-- Job 2 -->
            <div class="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all duration-300 cursor-pointer" appScrollReveal style="transition-delay: 100ms;">
              <div class="col-span-1 md:col-span-6 flex items-center gap-5">
                <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8"/><path d="M5 20V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/><path d="M3 20h18"/></svg>
                </div>
                <div>
                  <h4 class="text-lg text-white font-bricolage font-normal group-hover:translate-x-1 transition-transform">Atmosphere Director</h4>
                  <div class="flex items-center gap-3 mt-1 text-sm text-white/40">
                    <span class="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> Global</span>
                    <span class="w-1 h-1 rounded-full bg-white/20"></span>
                    <span>Interiors</span>
                  </div>
                </div>
              </div>
              <div class="col-span-1 md:col-span-4 flex flex-wrap gap-2">
                <span class="px-3 py-1 rounded-full border border-white/10 text-[11px] uppercase tracking-wider text-white/60 bg-white/5">Contract</span>
              </div>
              <div class="col-span-1 md:col-span-2 flex justify-end">
                <button class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </div>

            <!-- Job 3 -->
            <div class="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all duration-300 cursor-pointer" appScrollReveal style="transition-delay: 200ms;">
              <div class="col-span-1 md:col-span-6 flex items-center gap-5">
                <div class="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white shrink-0 border border-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>
                </div>
                <div>
                  <h4 class="text-lg text-white font-bricolage font-normal group-hover:translate-x-1 transition-transform">Site Lead</h4>
                  <div class="flex items-center gap-3 mt-1 text-sm text-white/40">
                    <span class="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> Dubai</span>
                    <span class="w-1 h-1 rounded-full bg-white/20"></span>
                    <span>Engineering</span>
                  </div>
                </div>
              </div>
              <div class="col-span-1 md:col-span-4 flex flex-wrap gap-2">
                <span class="px-3 py-1 rounded-full border border-white/10 text-[11px] uppercase tracking-wider text-white/60 bg-white/5">Project</span>
              </div>
              <div class="col-span-1 md:col-span-2 flex justify-end">
                <button class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover:text-white group-hover:border-white transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Filters Sidebar -->
          <div class="lg:col-span-4 pl-0 lg:pl-12" appScrollReveal style="transition-delay: 200ms;">
            <div class="bg-white/5 border border-white/5 rounded-3xl p-8 sticky top-32 backdrop-blur-md">
              <div class="flex items-center justify-between mb-8">
                <h3 class="text-white font-bricolage font-light text-xl">Refine Search</h3>
                <button class="text-xs text-white/40 hover:text-white transition-colors underline">Clear</button>
              </div>

              <!-- Department -->
              <div class="mb-8">
                <h4 class="text-xs uppercase tracking-widest text-white/40 font-medium mb-4">Focus Area</h4>
                <div class="space-y-3">
                  <label class="flex items-center gap-3 group cursor-pointer">
                    <input type="checkbox" checked class="accent-white h-4 w-4 bg-white/10 border-white/20 rounded cursor-pointer">
                    <span class="text-white/70 group-hover:text-white transition-colors text-sm">Design (5)</span>
                  </label>
                  <label class="flex items-center gap-3 group cursor-pointer">
                    <input type="checkbox" class="accent-white h-4 w-4 bg-white/10 border-white/20 rounded cursor-pointer">
                    <span class="text-white/70 group-hover:text-white transition-colors text-sm">Tech (2)</span>
                  </label>
                </div>
              </div>

              <!-- Location -->
              <div>
                <h4 class="text-xs uppercase tracking-widest text-white/40 font-medium mb-4">Region</h4>
                <div class="space-y-3">
                  <label class="flex items-center gap-3 group cursor-pointer">
                    <input type="radio" name="location" checked class="accent-white h-4 w-4 bg-white/10 border-white/20 cursor-pointer">
                    <span class="text-white/70 group-hover:text-white transition-colors text-sm">Global</span>
                  </label>
                  <label class="flex items-center gap-3 group cursor-pointer">
                    <input type="radio" name="location" class="accent-white h-4 w-4 bg-white/10 border-white/20 cursor-pointer">
                    <span class="text-white/70 group-hover:text-white transition-colors text-sm">HQ Only</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class CareersComponent {}
