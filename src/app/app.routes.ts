import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'forms',
    loadChildren: () =>
      import('./form-examples/form-examples.route').then((m) => m.FORM_EXAMPLES_ROUTES),
  },
  { path: '', pathMatch: 'full', redirectTo: 'forms' },
];
