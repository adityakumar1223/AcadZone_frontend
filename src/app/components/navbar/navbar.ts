import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="gm-navbar">
      <div class="gm-navbar-inner">

        <!-- Brand — div, NOT anchor tag, so no click/navigation -->
        <div class="gm-brand">
          <div class="gm-brand-icon">
            <svg width="20" height="20" viewBox="0 0 36 36" fill="none">
              <path d="M10 18C10 13.58 13.58 10 18 10C20.21 10 22.21 10.89 23.66 12.34L20.83 15.17C20.04 14.38 18.56 13.83 18 13.83C15.68 13.83 13.83 15.68 13.83 18C13.83 20.32 15.68 22.17 18 22.17C20.04 22.17 21.42 21.05 21.83 19.5H18V15.83H25.83C25.94 16.37 26 16.93 26 17.5C26 22.19 22.19 26 18 26C13.58 26 10 22.42 10 18Z" fill="#1a73e8"/>
            </svg>
          </div>
          <span class="gm-brand-name">AcadZone</span>
        </div>

        <div class="gm-nav-right">
          <button (click)="logout()" class="gm-signout-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sign Out
          </button>
        </div>

      </div>
    </nav>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&family=Google+Sans+Display:wght@400;700&display=swap');
    .gm-navbar { width:100%; height:58px; background:#ffffff; border-bottom:1px solid #dadce0; position:sticky; top:0; z-index:1000; box-shadow:0 1px 3px rgba(60,64,67,.12); }
    .gm-navbar-inner { height:100%; padding:0 24px; display:flex; align-items:center; justify-content:space-between; }
    .gm-brand { display:flex; align-items:center; gap:10px; cursor:default; user-select:none; pointer-events:none; }
    .gm-brand-icon { width:36px; height:36px; background:#e8f0fe; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .gm-brand-name { font-family:'Google Sans Display','Google Sans',sans-serif; font-size:18px; font-weight:700; color:#202124; letter-spacing:-0.3px; }
    .gm-nav-right { display:flex; align-items:center; gap:12px; }
    .gm-signout-btn { height:36px; padding:0 16px; background:transparent; color:#5f6368; border:1.5px solid #dadce0; border-radius:28px; font-family:'Google Sans',sans-serif; font-size:13px; font-weight:500; cursor:pointer; display:inline-flex; align-items:center; gap:7px; transition:background .2s,border-color .2s,color .2s; }
    .gm-signout-btn:hover { background:#fce8e6; border-color:#d93025; color:#d93025; }
    .gm-signout-btn svg { transition:transform .2s; }
    .gm-signout-btn:hover svg { transform:translateX(2px); }
  `]
})
export class NavbarComponent {
  router = inject(Router);
  logout() { this.router.navigate(['/login']); }
}