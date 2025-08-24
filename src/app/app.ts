import { Component, OnInit, inject } from '@angular/core';
import { Header } from './components/header/header';
import { ContentComponent } from './components/content/content.component';
import { Footer } from './components/footer/footer';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { UserContextService } from './services/user-context.service';
import { ThemeService } from './services/theme.service';
import { firstValueFrom } from 'rxjs'; // Ajouté

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, ContentComponent, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent implements OnInit {
  title = 'Angular Course';

  private auth = inject(AuthService);
  private users = inject(UserService);
  private userCtx = inject(UserContextService);
  private theme = inject(ThemeService);

  async ngOnInit() {
    // si token présent mais pas de contexte réhydraté → va chercher le profil
    if (this.auth.isAuthenticated() && !this.userCtx.getUser()) {
      try {
        const me = await firstValueFrom(this.users.getProfile()); // Angular >= 17
        this.userCtx.setUser({
          id: me.id, name: me.name, email: me.email
        });
      } catch {
        this.userCtx.clearUser();
      }
    }
    this.theme.set(this.theme.get());
  }
}
