import { Routes } from '@angular/router';
import { FormExamplesShellComponent } from './form-examples-shell.component';
import { BasicFormComponent } from './basic-form/basic-form.component';
import { DynamicFormComponent } from './dynamic-form/dynamic-form.component';

export const FORM_EXAMPLES_ROUTES: Routes = [
  {
    path: '',
    component: FormExamplesShellComponent,
    children: [
      { path: 'basic', component: BasicFormComponent },
      { path: 'dynamic', component: DynamicFormComponent },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'basic',
      },
    ],
  },
];
