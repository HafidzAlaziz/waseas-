
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-materials',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="process" class="bg-neutral-950 border-t border-white/5 py-24 px-6 relative">
      <!-- Section Number -->
      <div class="absolute top-12 right-6 md:right-12 z-0 opacity-10 font-bricolage font-bold text-[8rem] md:text-[10rem] leading-none text-white pointer-events-none select-none tracking-tighter">
        VOL. III
      </div>

      <div class="w-full max-w-5xl mx-auto relative z-10">
        <div class="text-center mb-16" appScrollReveal>
          <h3 class="text-3xl md:text-5xl font-bricolage font-light text-white mb-4">Tactile Substance</h3>
          <p class="text-white/50">Engineered elements for the new era of durability.</p>
        </div>

        <div class="flex flex-col gap-4">
          <!-- Item 1 -->
          <div class="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-4 md:p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all duration-300" appScrollReveal style="transition-delay: 100ms;">
            
            <div class="col-span-1 md:col-span-4 flex items-center gap-6">
              <div class="w-20 h-20 md:w-24 md:h-24 bg-white rounded-xl overflow-hidden shrink-0 relative flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1596238682029-76077755866b?q=80&w=320&auto=format&fit=crop" class="w-full h-full object-cover" alt="Stone">
              </div>
              <div>
                <h4 class="text-xl text-white font-bricolage font-light">Travertine Slate</h4>
                <p class="text-xs text-white/40 mt-1 uppercase tracking-wider">Honed Finish</p>
              </div>
            </div>

            <div class="col-span-1 md:col-span-6 grid grid-cols-3 gap-y-4 gap-x-2 border-l border-white/10 pl-6">
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-wide">Weight</div>
                <span class="text-white text-sm">2800 kg/m³</span>
              </div>
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-wide">Origin</div>
                <span class="text-white text-sm">Tuscany</span>
              </div>
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-wide">Rating</div>
                <span class="text-white text-sm">Class A1 Fire</span>
              </div>
              
              <!-- Frequency Bars -->
              <div class="col-span-3 mt-2">
                 <div class="flex items-center justify-between text-xs text-white/30 mb-1">
                   <span>Acoustic Damping</span>
                   <span>Freq. Response</span>
                 </div>
                 <div class="w-full h-8 flex items-end gap-0.5 opacity-50">
                   <div class="w-1 bg-white h-[40%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[60%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[80%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[65%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[50%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[45%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[60%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[75%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[90%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[70%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[55%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[40%] rounded-t-sm"></div>
                 </div>
              </div>
            </div>

            <div class="col-span-1 md:col-span-2 flex items-center justify-between md:justify-end gap-6">
              <span class="text-xl font-serif italic text-white">Tier S</span>
              <button class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors group-hover:border-white text-white">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
              </button>
            </div>
          </div>

          <!-- Item 2 -->
          <div class="group grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-4 md:p-6 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all duration-300" appScrollReveal style="transition-delay: 200ms;">
            <div class="col-span-1 md:col-span-4 flex items-center gap-6">
              <div class="w-20 h-20 md:w-24 md:h-24 bg-white rounded-xl overflow-hidden shrink-0 relative flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1542272201-b1ca555f8505?q=80&w=320&auto=format&fit=crop" class="w-full h-full object-cover" alt="Wood">
              </div>
              <div>
                <h4 class="text-xl text-white font-bricolage font-light">Oxidized Copper</h4>
                <p class="text-xs text-white/40 mt-1 uppercase tracking-wider">Patina Green</p>
              </div>
            </div>
             <div class="col-span-1 md:col-span-6 grid grid-cols-3 gap-y-4 gap-x-2 border-l border-white/10 pl-6">
               <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-wide">Life</div>
                <span class="text-white text-sm">100+ Years</span>
              </div>
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-wide">Recycled</div>
                <span class="text-white text-sm">95% Content</span>
              </div>
              <div class="flex flex-col gap-1">
                <div class="flex items-center gap-1.5 text-white/50 text-xs uppercase tracking-wide">Coating</div>
                <span class="text-white text-sm">Self-Healing</span>
              </div>
               <!-- Freq Bars 2 -->
              <div class="col-span-3 mt-2">
                 <div class="flex items-center justify-between text-xs text-white/30 mb-1">
                   <span>Reflectivity Index</span>
                   <span>Solar Gain</span>
                 </div>
                 <div class="w-full h-8 flex items-end gap-0.5 opacity-50">
                   <div class="w-1 bg-white h-[50%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[52%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[55%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[58%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[60%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[60%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[60%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[58%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[55%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[52%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[50%] rounded-t-sm"></div>
                   <div class="w-1 bg-white h-[48%] rounded-t-sm"></div>
                 </div>
              </div>
             </div>
            <div class="col-span-1 md:col-span-2 flex items-center justify-between md:justify-end gap-6">
              <span class="text-xl font-serif italic text-white">Tier A</span>
               <button class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors group-hover:border-white text-white">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class MaterialsComponent {}
