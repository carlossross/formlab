import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-form-examples-shell',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  template: `
    <h2>FormLab</h2>

    <!-- Este menú es temporal; luego lo estilizamos -->
    <nav>
      <a routerLink="basic" routerLinkActive="active">Basic Form</a>
      <a routerLink="dynamic" routerLinkActive="active">Dynamic</a>
      <a routerLink="form-builder" routerLinkActive="active">FormBuilder Form</a>
      <a routerLink="async" routerLinkActive="active">Async Validation</a>
      <a routerLink="cva" routerLinkActive="active">CVA + Signals</a>
    </nav>

    <hr />

    <!-- Aquí Angular colocará la vista hija -->
    <router-outlet></router-outlet>
  `,
  styles: ``,
})
export class FormExamplesShellComponent {}
