import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { TransactionListComponent } from './transaction-list/transaction-list.component';
import { TransactionFormComponent } from './transaction-form/transaction-form.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'signup',
    component: SignupComponent,
  },
  {
    path: 'transactions',
    component: TransactionListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'add',
    component: TransactionFormComponent,
    canActivate: [authGuard]
  },
  {
    path: 'edit/:id',
    component: TransactionFormComponent,
    canActivate: [authGuard]
  },
  // {
  //   path: '',
  //   redirectTo: '/transactions',
  //   pathMatch: 'full',
  //   canActivate: [authGuard]
  // },
  {
    path: '**',
    redirectTo: '/transactions',
  },
];
