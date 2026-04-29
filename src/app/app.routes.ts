import { Routes } from '@angular/router';
import { ParfumsComponent } from './parfums/parfums.component';
import { canActivateAuthRole } from './guards/auth-role.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { UserProfileComponent } from './user-profile/user-profile.component';

export const routes: Routes = [
  {
    path: 'parfums',
    component: ParfumsComponent,
    canActivate: [canActivateAuthRole],
    data: { role: 'ADMIN' }
  },
  {
    path: 'profile',
    component: UserProfileComponent
  },
  {
    path: 'forbidden',
    component: ForbiddenComponent
  },
  {
    path: '',
    redirectTo: 'parfums',
    pathMatch: 'full'
  }
];
