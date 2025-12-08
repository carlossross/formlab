import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { requiredTrimmed, minAge } from './basic-form.validators';

@Component({
  selector: 'app-basic-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './basic-form.component.html',
  styleUrl: './basic-form.component.scss',
})
export class BasicFormComponent {
  form = new FormGroup({
    name: new FormControl<string | null>(null, {
      validators: [requiredTrimmed()],
    }),
    email: new FormControl<string | null>(null, {
      validators: [Validators.required, Validators.email],
    }),
    age: new FormControl<number | null>(null, {
      // edad mínima 18, validación al hacer BLUR
      validators: [minAge(18)],
      updateOn: 'blur',
    }),
  });

  onSubmit() {
    // patrón típico: si es inválido, marcamos todo como 'touched'
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log('Form value:', this.form.value);
    console.log('Form status:', this.form.status);
  }
}
