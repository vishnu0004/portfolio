import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  template: `
    <section class="section experience-section">
      <h2 class="section-title">Professional Experience</h2>
      
      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-content glass">
            <div class="timeline-header">
              <div>
                <h3>Junior Full Stack Developer</h3>
                <h4 class="company">Duainfotech</h4>
              </div>
              <span class="date-badge">1 Year Experience</span>
            </div>
            <ul class="responsibilities">
              <li>
                <i class="fa-solid fa-check text-gradient"></i>
                Built and maintained highly responsive Angular frontend components for seamless user interaction.
              </li>
              <li>
                <i class="fa-solid fa-check text-gradient"></i>
                Developed robust REST APIs using Node.js and Express to handle core business logic.
              </li>
              <li>
                <i class="fa-solid fa-check text-gradient"></i>
                Connected and managed SQL databases to ensure reliable data storage and quick retrieval.
              </li>
              <li>
                <i class="fa-solid fa-check text-gradient"></i>
                Identified, debugged, and fixed critical bugs while improving overall application performance.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .timeline {
      position: relative;
      max-width: 800px;
      margin: 0 auto;
      padding-left: 2rem;
    }
    
    .timeline::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      width: 2px;
      background: linear-gradient(to bottom, var(--primary), var(--secondary));
    }
    
    .timeline-item {
      position: relative;
      margin-bottom: 3rem;
    }
    
    .timeline-dot {
      position: absolute;
      left: -2rem;
      top: 1.5rem;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--bg-color);
      border: 4px solid var(--primary);
      transform: translateX(-50%);
      box-shadow: 0 0 10px var(--primary-glow);
    }
    
    .timeline-content {
      padding: 2.5rem;
      border-radius: 20px;
      transition: var(--transition);
    }
    
    .timeline-content:hover {
      transform: translateX(10px);
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    
    .timeline-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    h3 {
      font-size: 1.5rem;
      color: var(--text-primary);
      margin-bottom: 0.3rem;
    }
    
    .company {
      font-size: 1.1rem;
      color: var(--text-secondary);
      font-weight: 500;
    }
    
    .date-badge {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 600;
      box-shadow: 0 4px 10px var(--primary-glow);
    }
    
    .responsibilities {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .responsibilities li {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      color: var(--text-secondary);
      line-height: 1.6;
    }
    
    .responsibilities i {
      margin-top: 0.3rem;
    }
    
    @media (max-width: 600px) {
      .timeline-header {
        flex-direction: column;
      }
    }
  `
})
export class Experience {

}
