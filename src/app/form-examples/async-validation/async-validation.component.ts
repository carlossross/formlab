import { Component, inject } from '@angular/core';
import { FakeEmailApiService } from './fake-email-api.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { emailUniqueValidator } from './asyncValidators';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-async-validation',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './async-validation.component.html',
  styleUrl: './async-validation.component.scss',
})
export class AsyncValidationComponent {
  form = new FormGroup({
    name: new FormControl<string | null>(null, {
      validators: [Validators.required],
    }),
    email: new FormControl<string | null>(null, {
      validators: [Validators.required, Validators.email],
      asyncValidators: [emailUniqueValidator()],
      // para no spamear mientras escribe, validamos al change + debounce
      updateOn: 'change',
    }),
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log('Async Validation Form Value:', this.form.value);
  }

  // Getters de conveniencia para el template
  get emailCtrl(): FormControl<string | null> {
    return this.form.controls.email as FormControl<string | null>;
  }

  get nameCtrl(): FormControl<string | null> {
    return this.form.controls.name as FormControl<string | null>;
  }
}
