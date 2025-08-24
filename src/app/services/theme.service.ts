import { Injectable } from '@angular/core';

const THEME_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private current: 'light' | 'dark' = this.read();

  set(theme: 'light' | 'dark') {
    console.log('Theme set:', theme); 
    this.current = theme;
    localStorage.setItem('theme', theme);
    document.body.setAttribute('data-theme', theme); 
  }

  get(): 'light' | 'dark' {
    return this.current;
  }

  private read(): 'light' | 'dark' {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'dark' ? 'dark' : 'light';
  }
}
