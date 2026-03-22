import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly USER_KEY = 'risly_user';
  private readonly LOGGED_KEY = 'risly_logged';

  register(name: string, email: string, password: string): boolean {
    const existingUser = localStorage.getItem(this.USER_KEY);
    if (existingUser) {
      const user = JSON.parse(existingUser);
      if (user.email === email) {
        return false;
      }
    }
    const userData = { name, email, password };
    localStorage.setItem(this.USER_KEY, JSON.stringify(userData));
    return true;
  }

  login(email: string, password: string): boolean {
    const userData = localStorage.getItem(this.USER_KEY);
    if (!userData) return false;
    const user = JSON.parse(userData);
    if (user.email === email && user.password === password) {
      localStorage.setItem(this.LOGGED_KEY, 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.LOGGED_KEY);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.LOGGED_KEY) === 'true';
  }

  getCurrentUser(): any {
    const userData = localStorage.getItem(this.USER_KEY);
    return userData ? JSON.parse(userData) : null;
  }
}