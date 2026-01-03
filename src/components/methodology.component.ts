
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '../directives/scroll-reveal.directive';

@Component({
  selector: 'app-methodology',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective],
  template: `
    <section id="methodology" class="bg-[#f8f8f8] text-neutral-900 py-32 px-6 relative border-t border-neutral-200">
      <div class="w-full max-w-7xl mx-auto relative z-10">
        
        <div class="flex flex-col items-center text-center mb-24" appScrollReveal>
          <span class="text-xs uppercase tracking-[0.3em] text-neutral-400 font-medium mb-4 block">Core Principles</span>
          <h2 class="text-4xl md:text-5xl font-bricolage font-light text-neutral-900 mb-6">The Methodology</h2>
          <p class="text-neutral-500 text-lg max-w-xl font-light">From abstract thought to concrete reality, our workflow is a disciplined reduction of chaos.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <!-- Step 1 -->
          <div class="group bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300" appScrollReveal style="transition-delay: 100ms;">
            <div class="w-14 h-14 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <span class="block text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Phase I</span>
            <h3 class="text-xl font-bricolage font-medium mb-3">Discovery</h3>
            <p class="text-sm text-neutral-500 leading-relaxed">Uncovering the hidden potential of the site and the unspoken desires of the inhabitant.</p>
          </div>

          <!-- Step 2 -->
          <div class="group bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300" appScrollReveal style="transition-delay: 200ms;">
             <div class="w-14 h-14 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            </div>
            <span class="block text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Phase II</span>
            <h3 class="text-xl font-bricolage font-medium mb-3">Blueprint</h3>
            <p class="text-sm text-neutral-500 leading-relaxed">Translating philosophy into geometry. The first lines are drawn not on paper, but in the mind.</p>
          </div>

          <!-- Step 3 -->
          <div class="group bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300" appScrollReveal style="transition-delay: 300ms;">
             <div class="w-14 h-14 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <span class="block text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Phase III</span>
            <h3 class="text-xl font-bricolage font-medium mb-3">Synthesis</h3>
            <p class="text-sm text-neutral-500 leading-relaxed">Merging structural integrity with aesthetic purity. Every joint and junction is calculated.</p>
          </div>

          <!-- Step 4 -->
          <div class="group bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300" appScrollReveal style="transition-delay: 400ms;">
            <div class="w-14 h-14 rounded-2xl bg-neutral-100 text-neutral-900 flex items-center justify-center mb-6 group-hover:bg-neutral-900 group-hover:text-white transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
            </div>
            <span class="block text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Phase IV</span>
            <h3 class="text-xl font-bricolage font-medium mb-3">Execution</h3>
            <p class="text-sm text-neutral-500 leading-relaxed">The final act of creation. Where our vision becomes your permanent reality.</p>
          </div>
        </div>

        <div class="mt-20 text-center" appScrollReveal>
          <a href="#" class="inline-flex items-center gap-2 text-neutral-900 border-b border-neutral-900 pb-0.5 hover:text-neutral-600 hover:border-neutral-600 transition-colors">
            Initiate Collaboration
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>

      </div>
    </section>
  `
})
export class MethodologyComponent {}
