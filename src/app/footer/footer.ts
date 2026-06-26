import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-social">
          <a href="https://linkedin.com/in/gaud-badal-381699290" target="_blank" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
          <a href="https://github.com/vishnu0004" target="_blank" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
        </div>
        
        <p class="copyright">
          &copy; {{ currentYear }} Gaud Badal. All rights reserved.
        </p>
        
        <p class="made-with">
          Made with <i class="fa-solid fa-heart text-gradient"></i> by Gaud Badal
        </p>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      background: var(--nav-bg);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-top: 1px solid var(--card-border);
      padding: 3rem 0;
      margin-top: 5rem;
      text-align: center;
    }
    
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.5rem;
    }
    
    .footer-social {
      display: flex;
      gap: 1.5rem;
    }
    
    .footer-social a {
      font-size: 1.5rem;
      color: var(--text-secondary);
      transition: var(--transition);
    }
    
    .footer-social a:hover {
      color: var(--primary);
      transform: translateY(-3px);
    }
    
    .copyright {
      color: var(--text-secondary);
      font-size: 0.95rem;
    }
    
    .made-with {
      font-weight: 500;
      font-size: 1rem;
    }
    
    .made-with i {
      margin: 0 4px;
    }
  `
})
export class Footer {
  currentYear = new Date().getFullYear();
}
