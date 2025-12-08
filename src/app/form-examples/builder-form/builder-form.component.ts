import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-builder-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './builder-form.component.html',
  styleUrl: './builder-form.component.scss',
})
export class BuilderFormComponent {
  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    projectName: this.fb.control<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    owner: this.fb.control<string>('', {
      nonNullable: true,
    }),
    tasks: this.fb.array<FormControl<string>>([
      this.fb.control<string>('Tarea inicial', { nonNullable: true }),
    ]),
  });

  get tasks(): FormArray<FormControl<string>> {
    return this.form.controls.tasks as FormArray<FormControl<string>>;
  }

  addTask() {
    this.tasks.push(this.fb.control<string>('', { nonNullable: true }));
  }

  removeTask(index: number) {
    this.tasks.removeAt(index);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log('FormBuilder form value:', this.form.value);
  }
}
