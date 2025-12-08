import { Routes } from '@angular/router';
import { FormExamplesShellComponent } from './form-examples-shell.component';
import { BasicFormComponent } from './basic-form/basic-form.component';

export const FORM_EXAMPLES_ROUTES: Routes = [
  {
    path: '',
    component: FormExamplesShellComponent,
    children: [
      { path: 'basic', component: BasicFormComponent },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'basic',
      },
    ],
  },
];
