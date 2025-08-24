import { Component, inject } from '@angular/core';
import { UserContextService, AppUser } from '../../services/user-context.service';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {
  public user$ = inject(UserContextService).user$;
  public theme = inject(ThemeService);
  constructor(private authService: AuthService, private router: Router, private userCtx: UserContextService, ) {}
  get isAuthenticated(): boolean { return this.authService.isAuthenticated(); }
  logout() {
    this.authService.logout();
    this.userCtx.clearUser();
    this.router.navigate(['/login']);
  }
}
