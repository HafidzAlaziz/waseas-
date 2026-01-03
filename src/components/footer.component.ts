
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-black text-white py-16 px-6 border-t border-white/10 relative z-10">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div class="col-span-1 md:col-span-2">
          <div class="flex items-center gap-2 mb-6">
             <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8"/>
                   <path d="M7 12c0 2.76 2.24 5 5 5s5-2.24 5-5s-2.24-5-5-5s-5 2.24-5 5"/>
                </svg>
             </div>
            <h2 class="text-2xl font-bricolage font-semibold">Velos</h2>
          </div>
          <p class="text-white/50 max-w-xs mb-8">Architecting the void. We build for the next century, using the materials of the past.</p>
          
          <div class="flex gap-4">
             <input type="email" placeholder="Email address" class="bg-white/5 border border-white/10 rounded-full px-6 py-3 w-64 focus:outline-none focus:border-white/30 transition-colors placeholder:text-white/20">
             <button class="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-neutral-200 transition-colors">Connect</button>
          </div>
        </div>
        
        <div class="flex flex-col gap-4">
          <h4 class="font-medium text-lg mb-2">Velos</h4>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Manifesto</a>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Collective</a>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Recognition</a>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Newsroom</a>
        </div>
        
        <div class="flex flex-col gap-4">
          <h4 class="font-medium text-lg mb-2">Works</h4>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Private Estates</a>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Corporate Spires</a>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Civic Spaces</a>
          <a href="#" class="text-white/60 hover:text-white transition-colors">Contact</a>
        </div>
      </div>
      
      <div class="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
        <p>© 2024 Velos Group. All rights reserved.</p>
        <div class="flex gap-6 mt-4 md:mt-0">
          <a href="#" class="hover:text-white transition-colors">Privacy</a>
          <a href="#" class="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
