import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const token = sessionStorage.getItem('token');
    const role = sessionStorage.getItem('role');
    const allowedRoles = route.data['roles'] as string[] | undefined;

    if (!token || !role) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
      this.router.navigate(['/']);
      return false;
    }

    return true;
  }
}
