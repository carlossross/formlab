import { JsonPipe } from '@angular/common';
import { Component, computed, effect } from '@angular/core';
import { FormControl, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { requiredTrimmed, minAge } from './basic-form.validators';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-basic-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './basic-form.component.html',
  styleUrl: './basic-form.component.scss',
})
export class BasicFormComponent {
  constructor() {
    effect(() => {
      console.log('Form status (signal):', this.statusSignal());
      console.log('Form value (signal):', this.valueSignal());
    });
  }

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
    tags: new FormArray<FormControl<string | null>>([
      new FormControl<string | null>('Angular'),
      new FormControl<string | null>('React'),
    ]),
  });

  // Signal basado en valueChanges
  valueSignal = toSignal(this.form.valueChanges, {
    initialValue: this.form.value,
  });

  // Signal basada en statusChanges
  statusSignal = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });

  isValid = computed(() => this.statusSignal() === 'VALID');
  isInvalid = computed(() => this.statusSignal() === 'INVALID');
  isPending = computed(() => this.statusSignal() === 'PENDING');

  dirtySignal = computed(() => {
    this.valueSignal();
    return this.form.dirty;
  });
  touchedSignal = computed(() => {
    this.valueSignal();
    return this.form.touched;
  });
  errorsSignal = computed(() => {
    this.valueSignal();
    return this.form.errors;
  });

  get tagsArray(): FormArray<FormControl<string | null>> {
    return this.form.controls.tags as FormArray<FormControl<string | null>>;
  }

  addTag() {
    this.tagsArray.push(new FormControl<string | null>(null));
  }

  removeTag(index: number) {
    console.log('index', index);
    this.tagsArray.removeAt(index);
  }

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
