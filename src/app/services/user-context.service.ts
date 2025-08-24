import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppUser = {
  id?: string;
  name?: string;
  email?: string;
  avatarUrl?: string;
  role?: string;
};

const LS_KEY = 'userContext';

@Injectable({ providedIn: 'root' })
export class UserContextService {
  private _user$ = new BehaviorSubject<AppUser | null>(this.read());
  user$ = this._user$.asObservable();

  getUser() { return this._user$.getValue(); }
  setUser(u: AppUser | null) {
    this._user$.next(u);
    if (u) localStorage.setItem(LS_KEY, JSON.stringify(u));
    else localStorage.removeItem(LS_KEY);
  }
  clearUser() { this.setUser(null); }

  private read(): AppUser | null {
    try { const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : null; }
    catch { return null; }
  }
}
