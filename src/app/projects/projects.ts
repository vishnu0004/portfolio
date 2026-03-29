import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section projects-section">
      <h2 class="section-title">Featured Projects</h2>
      
      <div class="projects-grid">
        <div class="project-card glass" *ngFor="let project of projects">
          <div class="project-content">
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-description">{{ project.description }}</p>
            
            <div class="tech-stack">
              <span class="tech-tag" *ngFor="let tech of project.tech">{{ tech }}</span>
            </div>
            
            <div class="project-links">
              <a [href]="project.github" target="_blank" class="btn-icon">
                <i class="fa-brands fa-github"></i> Source Code
              </a>
              <a [href]="project.demo" target="_blank" class="btn-icon btn-demo">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2.5rem;
    }
    
    .project-card {
      border-radius: 24px;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      display: flex;
      flex-direction: column;
    }
    
    .project-card:hover {
      transform: translateY(-15px) scale(1.02);
      box-shadow: 0 15px 35px rgba(0,0,0,0.2), 0 0 20px var(--primary-glow);
    }
    
    .project-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 5px;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
    }
    
    .project-content {
      padding: 2.5rem 2rem;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    
    .project-title {
      font-size: 1.6rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }
    
    .project-description {
      color: var(--text-secondary);
      margin-bottom: 2rem;
      line-height: 1.6;
      font-size: 1rem;
    }
    
    .tech-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.8rem;
      margin-bottom: 2rem;
    }
    
    .tech-tag {
      padding: 0.4rem 1rem;
      background: rgba(79, 70, 229, 0.1);
      color: var(--primary);
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      border: 1px solid rgba(79, 70, 229, 0.2);
    }
    
    [data-theme="dark"] .tech-tag {
      background: rgba(255, 255, 255, 0.05);
      color: #e2e8f0;
      border-color: rgba(255, 255, 255, 0.1);
    }
    
    .project-links {
      display: flex;
      gap: 1rem;
      margin-top: auto;
    }
    
    .btn-icon {
      flex: 1;
      text-align: center;
      padding: 0.8rem;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: var(--transition);
      background: rgba(0,0,0,0.05);
    }
    
    [data-theme="dark"] .btn-icon {
      background: rgba(255,255,255,0.05);
    }
    
    .btn-icon:hover {
      background: var(--primary);
      color: white;
    }
    
    .btn-demo {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
    }
    
    .btn-demo:hover {
      box-shadow: 0 5px 15px var(--primary-glow);
      transform: translateY(-2px);
    }
  `
})
export class Projects {
  projects = [
    {
      title: 'Social Network Website',
      description: 'A dedicated social platform allowing users to create accounts, make posts, and interact with a comprehensive friend system.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Automatic I-Card Generator',
      description: 'A utility tool that automatically formats and generates identity cards on the fly based on user input.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Movie Recommendation System',
      description: 'An intelligent platform integrating a Machine Learning API to suggest movies tailored to user preferences.',
      tech: ['Angular', 'Node.js', 'Machine Learning API'],
      github: '#',
      demo: '#'
    }
  ];
}
