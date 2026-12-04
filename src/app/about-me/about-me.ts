
import { Component, HostListener } from '@angular/core';

@Component({
    selector: 'app-about-me',
    standalone: true,
    imports: [],
    templateUrl: './about-me.html',
    styleUrl: './about-me.scss'
})
export class AboutMe {

    showNavigation = false;

    toggleNavigation(event: Event): void {
        event.stopPropagation();
        this.showNavigation = !this.showNavigation;
    }

    closeNavigationMenu(): void {
        this.showNavigation = false;
    }

    @HostListener('document:click', ['$event'])
    closeNavigation(event: Event): void {
        const target = event.target as HTMLElement;

        if (!target.closest('.maps-wrapper')) {
            this.showNavigation = false;
        }
    }
}
