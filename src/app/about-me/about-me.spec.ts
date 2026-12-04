

import { Component, HostListener } from '@angular/core';

/**
 * About Me Component
 *
 * Handles the about-me section functionality including:
 * - Displaying personal information
 * - Navigation menu for Google Maps and Apple Maps
 *
 * @author Eugen Birich
 * @version 1.0.0
 */
@Component({
    selector: 'app-about-me',
    standalone: true,
    imports: [],
    templateUrl: './about-me.html',
    styleUrl: './about-me.scss'
})
export class AboutMe {

    showNavigation = false;

    // Navigation öffnen und schließen
    toggleNavigation(event: Event): void {
        event.stopPropagation();
        this.showNavigation = !this.showNavigation;
    }

    // Navigation nach Auswahl schließen
    closeNavigationMenu(): void {
        this.showNavigation = false;
    }

    // Navigation bei Klick außerhalb schließen
    @HostListener('document:click', ['$event'])
    closeNavigation(event: Event): void {
        const target = event.target as HTMLElement;

        if (!target.closest('.maps-wrapper')) {
            this.showNavigation = false;
        }
    }

    // Navigation mit Escape-Taste schließen
    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.showNavigation = false;
    }
}
