

import { Injectable, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { filter, firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {

  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  public async scrollTo(id: string, event?: Event): Promise<void> {
    event?.preventDefault();

    if (!isPlatformBrowser(this.platformId)) return;

    const currentUrl = this.router.url.split(/[?#]/)[0];

    if (currentUrl !== '/') {

      // Auf das Ende der Navigation warten
      const navigationFinished = firstValueFrom(
        this.router.events.pipe(
          filter(event => event instanceof NavigationEnd)
        )
      );

      const navigationStarted = await this.router.navigateByUrl('/');

      if (!navigationStarted) return;

      await navigationFinished;
    }

    // Vorhandenes Fragment entfernen
    window.history.replaceState({}, '', '/');

    // Auf das Rendering warten
    setTimeout(() => {
      this.scrollToElement(id, 0);
    }, 100);
  }

  private scrollToElement(id: string, attempts: number): void {

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      return;
    }

    if (attempts < 50) {
      setTimeout(() => {
        this.scrollToElement(id, attempts + 1);
      }, 50);
    } else {
      console.error(`Scroll-Ziel nicht gefunden: ${id}`);
    }
  }
}
