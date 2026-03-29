import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  template: `
    <section class="section contact-section">
      <h2 class="section-title">Get In Touch</h2>
      
      <div class="contact-container">
        <div class="contact-info glass">
          <h3>Contact Information</h3>
          <p class="subtitle">Feel free to reach out to me for any opportunities or just to say hi!</p>
          
          <div class="info-items">
            <div class="info-item">
              <div class="icon-box"><i class="fa-solid fa-envelope"></i></div>
              <div>
                <h4>Email</h4>
                <a href="mailto:badal.123@example.com">badal.123&#64;example.com</a>
              </div>
            </div>
            
            <div class="info-item">
              <div class="icon-box"><i class="fa-solid fa-phone"></i></div>
              <div>
                <h4>Phone</h4>
                <a href="tel:+1234567890">+1 234 567 890</a>
              </div>
            </div>
          </div>
          
          <div class="social-links">
            <a href="#" class="social-icon" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="#" class="social-icon" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
          </div>
        </div>
        
        <form class="contact-form glass" (submit)="onSubmit($event)">
          <h3>Send a Message</h3>
          
          <div class="form-group">
            <label for="name">Your Name</label>
            <input type="text" id="name" placeholder="John Doe" required>
          </div>
          
          <div class="form-group">
            <label for="email">Your Email</label>
            <input type="email" id="email" placeholder="john@example.com" required>
          </div>
          
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" rows="5" placeholder="Let's build something amazing together..." required></textarea>
          </div>
          
          <button type="submit" class="btn btn-primary submit-btn">
            Send Message <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </section>
  `,
  styles: `
    .contact-container {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 2rem;
    }
    
    .contact-info, .contact-form {
      padding: 3rem;
      border-radius: 24px;
    }
    
    .contact-info h3, .contact-form h3 {
      font-size: 1.8rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    
    .subtitle {
      color: var(--text-secondary);
      margin-bottom: 2.5rem;
      line-height: 1.6;
    }
    
    .info-items {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-bottom: 3rem;
    }
    
    .info-item {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .icon-box {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      background: rgba(79, 70, 229, 0.1);
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
    }
    
    [data-theme="dark"] .icon-box {
      background: rgba(255, 255, 255, 0.05);
    }
    
    .info-item h4 {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin-bottom: 0.2rem;
    }
    
    .info-item a {
      color: var(--text-primary);
      font-weight: 500;
      transition: var(--transition);
    }
    
    .info-item a:hover {
      color: var(--primary);
    }
    
    .social-links {
      display: flex;
      gap: 1rem;
    }
    
    .social-icon {
      width: 45px;
      height: 45px;
      border-radius: 50%;
      background: var(--bg-color);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-primary);
      transition: var(--transition);
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    }
    
    .social-icon:hover {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      transform: translateY(-3px);
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: var(--text-primary);
      font-size: 0.95rem;
    }
    
    input, textarea {
      width: 100%;
      padding: 1rem 1.2rem;
      border-radius: 12px;
      background: var(--bg-color);
      border: 1px solid var(--card-border);
      color: var(--text-primary);
      font-family: var(--font-main);
      transition: var(--transition);
    }
    
    input:focus, textarea:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 3px var(--primary-glow);
    }
    
    .submit-btn {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 0.8rem;
      font-size: 1.1rem;
      padding: 1rem;
    }
    
    @media (max-width: 900px) {
      .contact-container {
        grid-template-columns: 1fr;
      }
    }
  `
})
export class Contact {
  onSubmit(event: Event) {
    event.preventDefault();
    // Demo functionality
    alert('Thank you for your message! This is a demo template so the backend is not connected yet.');
    (event.target as HTMLFormElement).reset();
  }
}
