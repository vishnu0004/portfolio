import { Component, signal, HostListener, Inject, PLATFORM_ID, OnInit } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="navbar" [ngClass]="{'scrolled': isScrolled()}">
      <div class="nav-container">
        <div class="logo">
          <a href="#home" class="text-gradient">Badal<span class="dot">.</span></a>
        </div>

        <nav class="nav-links" [ngClass]="{'active': isMobileMenuOpen()}">
          <a href="#home" (click)="closeMenu()">Home</a>
          <a href="#about" (click)="closeMenu()">About</a>
          <a href="#skills" (click)="closeMenu()">Skills</a>
          <a href="#experience" (click)="closeMenu()">Experience</a>
          <a href="#projects" (click)="closeMenu()">Projects</a>
          <a href="#contact" (click)="closeMenu()">Contact</a>
        </nav>

        <div class="nav-actions">
          <button class="theme-toggle" (click)="toggleTheme()" aria-label="Toggle Theme">
            <i class="fa-solid" [ngClass]="isDarkMode() ? 'fa-sun' : 'fa-moon'"></i>
          </button>
          <button class="menu-toggle d-mobile" (click)="toggleMenu()" aria-label="Toggle Menu">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      transition: all 0.3s ease;
      background: transparent;
      padding: 1.5rem 0;
    }
    .navbar.scrolled {
      background: var(--nav-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      padding: 1rem 0;
    }
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo a {
      font-size: 1.8rem;
      font-weight: 800;
      letter-spacing: -1px;
    }
    .logo .dot {
      color: var(--primary);
    }
    .nav-links {
      display: flex;
      gap: 2rem;
    }
    .nav-links a {
      font-weight: 500;
      font-size: 1rem;
      position: relative;
    }
    .nav-links a::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: -4px;
      left: 0;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      transition: width 0.3s ease;
    }
    .nav-links a:hover::after {
      width: 100%;
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .theme-toggle, .menu-toggle {
      background: none;
      border: none;
      color: var(--text-primary);
      font-size: 1.2rem;
      cursor: pointer;
      transition: color 0.3s ease;
    }
    .theme-toggle:hover, .menu-toggle:hover {
      color: var(--primary);
    }
    .d-mobile {
      display: none;
    }
    
    @media (max-width: 768px) {
      .d-mobile {
        display: block;
      }
      .nav-links {
        position: absolute;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: var(--nav-bg);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding-top: 4rem;
        gap: 2rem;
        clip-path: circle(0% at right 2rem top 2rem);
        transition: all 0.5s ease-in-out;
        z-index: -1;
      }
      .nav-links.active {
        clip-path: circle(150% at right 2rem top 2rem);
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      }
    }
  `
})
export class Navbar implements OnInit {
  isScrolled = signal(false);
  isDarkMode = signal(true);
  isMobileMenuOpen = signal(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      // Check initial theme logic
      const theme = document.body.getAttribute('data-theme');
      this.isDarkMode.set(theme === 'dark');
    }
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      // Force check scroll position on load so header gets background if already scrolled down
      this.isScrolled.set(window.scrollY > 50);
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 50);
    }
  }

  toggleTheme() {
    if (isPlatformBrowser(this.platformId)) {
      const current = this.isDarkMode();
      this.isDarkMode.set(!current);
      document.body.setAttribute('data-theme', !current ? 'dark' : 'light');
    }
  }

  toggleMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMobileMenuOpen.set(false);
  }
}
