
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { ProjectsComponent } from './components/projects.component';
import { MaterialsComponent } from './components/materials.component';
import { CareersComponent } from './components/careers.component';
import { MethodologyComponent } from './components/methodology.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    ProjectsComponent,
    MaterialsComponent,
    CareersComponent,
    MethodologyComponent,
    FooterComponent
  ],
  template: `
    <!-- Global Grid Lines Background -->
    <div class="fixed inset-0 w-full max-w-[80rem] mx-auto pointer-events-none z-0 flex justify-between px-6 md:px-12 opacity-[0.15]">
      <div class="w-px h-full bg-white/20"></div>
      <div class="w-px h-full bg-white/20 hidden md:block"></div>
      <div class="w-px h-full bg-white/20 hidden md:block"></div>
      <div class="w-px h-full bg-white/20"></div>
    </div>

    <!-- Main Content -->
    <div class="relative z-10">
      <app-navbar></app-navbar>
      <app-hero></app-hero>
      <app-projects></app-projects>
      <app-materials></app-materials>
      <app-careers></app-careers>
      <app-methodology></app-methodology>
      <app-footer></app-footer>
    </div>
  `
})
export class AppComponent {}
