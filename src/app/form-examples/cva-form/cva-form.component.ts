import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FancyInputComponent } from '../components/cva-input.component';

@Component({
  selector: 'app-cva-form',
  imports: [ReactiveFormsModule, JsonPipe, FancyInputComponent],
  templateUrl: './cva-form.component.html',
  styleUrl: './cva-form.component.scss',
})
export class CvaFormComponent {
  form = new FormGroup({
    title: new FormControl<string | null>(null, {
      validators: [Validators.required],
    }),
    email: new FormControl<string | null>(null, {
      validators: [Validators.required, Validators.email],
    }),
  });

  get titleCtrl(): FormControl<string | null> {
    return this.form.controls.title as FormControl<string | null>;
  }

  get emailCtrl(): FormControl<string | null> {
    return this.form.controls.email as FormControl<string | null>;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log('CVA Form value:', this.form.value);
  }
}
