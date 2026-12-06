
import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot
} from '@angular/router';
import { AuthService } from './auth.service';
import { map, catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ) {

    if (this.auth.isLoggedIn) {
      return true;
    }

    return this.auth.loadCurrentUser().pipe(
      map(() => true),
      catchError(() => {
        this.auth.clearUser();

        return of(
          this.router.createUrlTree(['/login'], {
            queryParams: { returnUrl: state.url }
          })
        );
      })
    );
  }
}
