import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  template: `
    <section class="hero-section flex-center">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      
      <div class="hero-content glass">
        <h3 class="greeting">Hello, I am</h3>
        <h1 class="name">Gaud Badal H</h1>
        <div class="typewriter-container">
          <h2 class="title text-gradient">{{ currentRole() }}<span class="cursor">|</span></h2>
        </div>
        <p class="description">
          A passionate Full Stack Developer with 1 year of professional experience building modern web applications using Angular and Node.js.
        </p>
        <div class="cta-buttons">
          <a href="#contact" class="btn btn-primary">Hire Me</a>
          <a href="#projects" class="btn btn-outline">View Work</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero-section {
      min-height: 100vh;
      position: relative;
      overflow: hidden;
      padding: 6rem 2rem 2rem 2rem;
    }
    
    /* Abstract blobs for background */
    .blob {
      position: absolute;
      filter: blur(80px);
      z-index: -1;
      opacity: 0.5;
    }
    
    .blob-1 {
      top: 10%;
      left: 10%;
      width: 400px;
      height: 400px;
      background: var(--primary-glow);
      border-radius: 50%;
      animation: float 8s infinite alternate ease-in-out;
    }
    
    .blob-2 {
      bottom: 10%;
      right: 10%;
      width: 350px;
      height: 350px;
      background: var(--secondary-glow);
      border-radius: 50%;
      animation: float 10s infinite alternate-reverse ease-in-out;
    }
    
    @keyframes float {
      0% { transform: translateY(0) scale(1); }
      100% { transform: translateY(-50px) scale(1.1); }
    }
    
    .hero-content {
      max-width: 800px;
      width: 100%;
      padding: 4rem;
      border-radius: 24px;
      text-align: center;
      position: relative;
      z-index: 10;
    }
    
    .greeting {
      font-size: 1.5rem;
      font-weight: 500;
      color: var(--text-secondary);
      margin-bottom: 0.5rem;
    }
    
    .name {
      font-size: 4rem;
      font-weight: 800;
      margin-bottom: 1rem;
      letter-spacing: -1px;
      color: var(--text-primary);
    }
    
    .typewriter-container {
      height: 60px;
      margin-bottom: 1.5rem;
    }
    
    .title {
      font-size: 2.5rem;
    }
    
    .cursor {
      animation: blink 1s infinite;
      color: var(--text-primary);
      margin-left: 5px;
      font-weight: 300;
    }
    
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    
    .description {
      font-size: 1.2rem;
      color: var(--text-secondary);
      margin-bottom: 3rem;
      max-width: 600px;
      margin-inline: auto;
    }
    
    .cta-buttons {
      display: flex;
      gap: 1.5rem;
      justify-content: center;
    }
    
    @media (max-width: 768px) {
      .name { font-size: 3rem; }
      .title { font-size: 1.8rem; }
      .hero-content { padding: 2rem 1rem; }
      .cta-buttons { flex-direction: column; }
    }
  `
})
export class Hero implements OnInit {
  roles = ["Full Stack Developer", "Angular Expert", "Node.js Enthusiast"];
  currentRole = signal('');
  roleIndex = 0;
  charIndex = 0;
  isDeleting = false;

  ngOnInit() {
    this.typeRole();
  }

  typeRole() {
    const current = this.roles[this.roleIndex];
    if (this.isDeleting) {
      this.currentRole.set(current.substring(0, this.charIndex - 1));
      this.charIndex--;
    } else {
      this.currentRole.set(current.substring(0, this.charIndex + 1));
      this.charIndex++;
    }

    let typeSpeed = this.isDeleting ? 50 : 100;

    if (!this.isDeleting && this.charIndex === current.length) {
      typeSpeed = 2000; // Pause at end
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      typeSpeed = 500; // Pause before new word
    }

    setTimeout(() => this.typeRole(), typeSpeed);
  }
}
