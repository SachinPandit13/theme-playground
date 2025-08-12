import { Injectable } from '@angular/core';

const THEME_KEY = 'preferred-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private current: 'light' | 'dark' = 'light';

  constructor() {
    const saved = localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    this.current = saved ?? 'light';
    this.apply(this.current);
  }

  toggle() {
    this.current = this.current === 'light' ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, this.current);
    this.apply(this.current);
  }

  get(): 'light' | 'dark' {
    return this.current;
  }

  private apply(theme: 'light' | 'dark') {
    document.body.classList.remove('light-theme', 'dark-theme');
    document.body.classList.add(`${theme}-theme`);
  }
}
