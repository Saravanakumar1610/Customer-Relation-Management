import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'customers',
    loadChildren: () =>
      import('./customerComponents/customer.routes')
        .then(m => m.CUSTOMER_ROUTES)
  },
  { path: '', redirectTo: 'customers', pathMatch: 'full' }
];
