
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 animate-slide-up [animation-delay:0.5s] opacity-0 fill-mode-forwards">
      <nav class="w-full max-w-4xl flex items-center justify-between px-2 py-2 pr-2 md:pr-6 border border-white/10 bg-neutral-900/80 backdrop-blur-xl rounded-full shadow-2xl">
        <!-- Logo -->
        <div class="flex items-center gap-3 pl-4">
          <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8"/>
              <path d="M7 12c0 2.76 2.24 5 5 5s5-2.24 5-5s-2.24-5-5-5s-5 2.24-5 5"/>
            </svg>
          </div>
          <span class="font-bricolage font-semibold text-lg tracking-tight text-white hidden sm:block">Velos</span>
        </div>

        <!-- Desktop Links -->
        <div class="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <a href="#" class="text-white hover:text-white transition-colors">Atelier</a>
          <a href="#projects" class="hover:text-white transition-colors">Selected Works</a>
          <a href="#process" class="hover:text-white transition-colors">Substance</a>
          <a href="#careers" class="hover:text-white transition-colors">Join</a>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-2">
          <button class="w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button class="relative w-10 h-10 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
            <span class="absolute top-2 right-2 w-1.5 h-1.5 bg-white rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></span>
          </button>
        </div>
      </nav>
    </div>
  `
})
export class NavbarComponent {}
