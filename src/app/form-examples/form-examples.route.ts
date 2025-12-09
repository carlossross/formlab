import { Routes } from '@angular/router';
import { FormExamplesShellComponent } from './form-examples-shell.component';
import { BasicFormComponent } from './basic-form/basic-form.component';
import { DynamicFormComponent } from './dynamic-form/dynamic-form.component';
import { BuilderFormComponent } from './builder-form/builder-form.component';
import { AsyncValidationComponent } from './async-validation/async-validation.component';
import { CvaFormComponent } from './cva-form/cva-form.component';

export const FORM_EXAMPLES_ROUTES: Routes = [
  {
    path: '',
    component: FormExamplesShellComponent,
    children: [
      { path: 'basic', component: BasicFormComponent },
      { path: 'dynamic', component: DynamicFormComponent },
      { path: 'form-builder', component: BuilderFormComponent },
      { path: 'async', component: AsyncValidationComponent },
      { path: 'cva', component: CvaFormComponent },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'basic',
      },
    ],
  },
];
