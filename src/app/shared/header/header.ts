import { Component, inject, ViewChild, ElementRef } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ScrollService } from '../../services/scroll.service';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  /** ScrollService for navigation */
  public scroll = inject(ScrollService);

  /** Router */
  private router = inject(Router);

  /** Checks whether the code is running in the browser */
  private platformId = inject(PLATFORM_ID);


  /** Reference to the mobile navigation dialog */
  @ViewChild('navDialog')
  navDialog!: ElementRef<HTMLDialogElement>;

  constructor() {

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.closeNavDialog();
      });

  }

  /** Opens the mobile hamburger menu */
  public openNavDialog(): void {
    this.openDialog(this.navDialog);
  }

  /** Closes the mobile hamburger menu */
  public closeNavDialog(): void {
    this.closeDialog(this.navDialog);
  }

  /** Opens the dialog */
  private openDialog(dialogRef: ElementRef<HTMLDialogElement>): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const dlg = dialogRef?.nativeElement;

    if (!dlg) return;

    dlg.showModal();
    document.body.classList.add('no-scroll');

    this.setupDialogEventListeners(dlg);
  }

  /** Closes the dialog */
  private closeDialog(dialogRef: ElementRef<HTMLDialogElement>): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const dlg = dialogRef?.nativeElement;

    if (!dlg) return;
    if (dlg.open) dlg.close();

    document.body.classList.remove('no-scroll');
  }

  /** Handles clicks outside the dialog */
  private setupDialogEventListeners(dlg: HTMLDialogElement): void {

    if (!isPlatformBrowser(this.platformId)) return;

    const onBackdropClick = (e: MouseEvent) => {
      if (e.target === dlg) dlg.close();
    };

    const onClose = () => {
      document.body.classList.remove('no-scroll');

      dlg.removeEventListener('click', onBackdropClick);
      dlg.removeEventListener('close', onClose);
    };

    dlg.addEventListener('click', onBackdropClick);
    dlg.addEventListener('close', onClose);
  }
}
