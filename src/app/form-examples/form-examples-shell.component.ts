import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-form-examples-shell',
  imports: [RouterLink, RouterOutlet],
  template: `
    <h2>FormLab</h2>

    <!-- Este menú es temporal; luego lo estilizamos -->
    <nav>
      <a routerLink="basic">Basic Form</a>
    </nav>

    <hr />

    <!-- Aquí Angular colocará la vista hija -->
    <router-outlet></router-outlet>
  `,
  styles: ``,
})
export class FormExamplesShellComponent {}
