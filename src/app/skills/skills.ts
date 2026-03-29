import { Component, ElementRef, ViewChild, ChangeDetectorRef, AfterViewInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="section skills-section">
      <h2 class="section-title">Technical Skills</h2>
      
      <div class="skills-container glass" #skillsContainer>
        <div class="skill-item" *ngFor="let skill of skills">
          <div class="skill-info">
            <span class="skill-name">
              <i [class]="skill.icon"></i> {{ skill.name }}
            </span>
            <span class="skill-percentage">{{ skill.level }}%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" [style.width]="isVisible ? skill.level + '%' : '0%'"></div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .skills-container {
      padding: 3rem;
      border-radius: 24px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem 4rem;
    }
    
    @media (max-width: 600px) {
      .skills-container {
        padding: 2rem 1.5rem;
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }
    
    .skill-item {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }
    
    .skill-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 500;
      color: var(--text-primary);
    }
    
    .skill-name i {
      margin-right: 8px;
      color: var(--primary);
      width: 20px;
      text-align: center;
    }
    
    .progress-bar-bg {
      width: 100%;
      height: 10px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      overflow: hidden;
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    
    [data-theme="light"] .progress-bar-bg {
      background: rgba(0, 0, 0, 0.1);
    }

    .progress-bar-fill {
  height: 100%;
  width: 0;
  background: linear-gradient(
    90deg,
    var(--primary),
    var(--secondary)
  );
  border-radius: 10px;
  transition: width 1.5s ease;
  box-shadow: 0 0 10px var(--primary-glow);
}
    
    // .progress-bar-fill {
    //   height: 100%;
    //   background: linear-gradient(90deg, var(--primary), var(--secondary));
    //   border-radius: 10px;
    //   transition: width 1.5s cubic-bezier(0.1, 0.5, 0.1, 1);
    //   box-shadow: 0 0 10px var(--primary-glow);
    // }
  `
})
export class Skills implements AfterViewInit {
  @ViewChild('skillsContainer', { static: false }) container!: ElementRef;
  
  isVisible = false;
  
  skills = [
    { name: 'Angular', level: 90, icon: 'fa-brands fa-angular' },
    { name: 'Node.js', level: 85, icon: 'fa-brands fa-node-js' },
    { name: 'SQL', level: 80, icon: 'fa-solid fa-database' },
    { name: 'JavaScript', level: 90, icon: 'fa-brands fa-js' },
    { name: 'HTML', level: 95, icon: 'fa-brands fa-html5' },
    { name: 'CSS', level: 90, icon: 'fa-brands fa-css3-alt' },
    { name: 'Git / GitHub', level: 85, icon: 'fa-brands fa-github' },
    { name: 'REST API', level: 88, icon: 'fa-solid fa-network-wired' }
  ];

  constructor(private cdr: ChangeDetectorRef, private ngZone: NgZone) {}

  ngAfterViewInit() {
    // Best practice: Run IntersectionObserver setup outside Angular zone to prevent memory/performance leaks
    this.ngZone.runOutsideAngular(() => {
      this.setupObserver();
    });
  }

  // setupObserver() {
  //   try {
  //     const observer = new IntersectionObserver((entries) => {
  //       entries.forEach(entry => {
  //         if (entry.isIntersecting) {
  //           // Re-enter Angular zone safely when we need to update the view
  //           this.ngZone.run(() => {
  //             this.isVisible = true;
  //             this.cdr.detectChanges(); // Explicitly trigger DOM change
  //           });
  //           observer.disconnect(); // Correctly stop observing after first intersect
  //         }
  //       });
  //     }, { threshold: 0.1 }); // Lower threshold ensures it triggers earlier when element comes into view
      
  //     if (this.container && this.container.nativeElement) {
  //       observer.observe(this.container.nativeElement);
  //     }
  //   } catch(e) {
  //     // Fallback for environments without IntersectionObserver
  //     this.ngZone.run(() => {
  //       this.isVisible = true;
  //       this.cdr.detectChanges();
  //     });
  //   }
  // }

  setupObserver() {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      this.ngZone.run(() => {
        this.isVisible = true;
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {

        // Wait until DOM is painted
        requestAnimationFrame(() => {
          setTimeout(() => {
            this.ngZone.run(() => {
              this.isVisible = true;
            });
          }, 100);
        });

        observer.disconnect();
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });

  if (this.container?.nativeElement) {
    observer.observe(this.container.nativeElement);
  }
}
}
