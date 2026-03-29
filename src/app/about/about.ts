import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  template: `
    <section class="section about-section">
      <h2 class="section-title">About Me</h2>
      
      <div class="about-grid">
        <div class="about-card glass">
          <div class="icon-wrapper">
             <i class="fa-solid fa-code"></i>
          </div>
          <h3>Professional Summary</h3>
          <p>
            I am a Full Stack Developer specializing in building modern web applications using Angular for the frontend and Node.js for the backend. With a solid foundation in SQL databases and a passion for creating seamless user experiences.
          </p>
        </div>
        
        <div class="about-card glass">
          <div class="icon-wrapper">
             <i class="fa-solid fa-briefcase"></i>
          </div>
          <h3>Experience</h3>
          <p>
            I bring <strong>1 year of professional experience</strong> at Duainfotech, where I successfully built and shipped web solutions, optimizing both frontend components and RESTful APIs to deliver high-performance applications.
          </p>
        </div>
        
        <div class="about-card glass">
          <div class="icon-wrapper">
             <i class="fa-solid fa-rocket"></i>
          </div>
          <h3>Career Goals</h3>
          <p>
            I am driven by continuous learning and ambition. My ultimate career goal is to evolve into a <strong>Senior Full Stack Engineer</strong> and eventually transition into the field of <strong>AI Development</strong>.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about-section {
      position: relative;
    }
    
    .about-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-top: 3rem;
    }
    
    .about-card {
      padding: 2.5rem;
      border-radius: 20px;
      transition: var(--transition);
      position: relative;
      overflow: hidden;
    }
    
    .about-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 10px 40px -10px var(--primary-glow);
    }
    
    .icon-wrapper {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      color: white;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 15px var(--primary-glow);
    }
    
    h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    
    p {
      color: var(--text-secondary);
      font-size: 1.05rem;
      line-height: 1.7;
    }
    
    strong {
      color: var(--text-primary);
      font-weight: 600;
    }
  `
})
export class About {

}
