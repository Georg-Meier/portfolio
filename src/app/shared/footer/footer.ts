import { Component,HostListener, inject } from '@angular/core';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {

  public scroll = inject(ScrollService);
  showNavigation = false;

  toggleNavigation(event: Event): void {
    event.stopPropagation();
    this.showNavigation = !this.showNavigation;
  }

   @HostListener('document:click', ['$event'])
    closeNavigation(event: Event): void {
        const target = event.target as HTMLElement;

        if (!target.closest('.maps-wrapper')) {
            this.showNavigation = false;
        }
    }


  callPhone(event: Event): void {
    event.stopPropagation();
    window.location.href = 'tel:+496021123456';
  }


  sendEmail(event: Event): void {
    event.stopPropagation();
    window.location.href = 'mailto:main@birich.dev';
  }
}
