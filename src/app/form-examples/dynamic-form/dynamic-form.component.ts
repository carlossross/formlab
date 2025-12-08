import { JsonPipe } from '@angular/common';
import { Component, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface JobFormValue {
  position: string | null;
  company: string | null;
  years: number | null;
}

type JobFormGroup = FormGroup<{
  position: FormControl<string | null>;
  company: FormControl<string | null>;
  years: FormControl<number | null>;
}>;

@Component({
  selector: 'app-dynamic-form',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './dynamic-form.component.html',
  styleUrl: './dynamic-form.component.scss',
})
export class DynamicFormComponent {
  form = new FormGroup({
    jobs: new FormArray<JobFormGroup>([]),
  });

  // Signal con el valor del formulario (jobs) en tiempo real
  valueSignal = toSignal(this.form.valueChanges, {
    initialValue: this.form.value,
  });

  get jobsArray(): FormArray<JobFormGroup> {
    return this.form.controls.jobs as FormArray<JobFormGroup>;
  }

  jobsCountSignal = computed(() => {
    const value = this.valueSignal(); // 👈 dependencia reactiva

    const jobs = value?.jobs ?? [];
    return jobs.length;
  });

  validJobsCountSignal = computed(() => {
    // trigger reactivo
    this.valueSignal();

    return this.jobsArray.controls.filter((group) => group.valid).length;
  });

  invalidJobsCountSignal = computed(() => {
    // trigger reactivo
    this.valueSignal();

    return this.jobsArray.controls.filter((group) => group.invalid).length;
  });

  private createJobGroup(initial?: Partial<JobFormValue>): JobFormGroup {
    return new FormGroup({
      position: new FormControl<string | null>(initial?.position ?? null, {
        validators: [Validators.required],
      }),
      company: new FormControl<string | null>(initial?.company ?? null, {
        validators: [Validators.required],
      }),
      years: new FormControl<number | null>(initial?.years ?? null, {
        validators: [Validators.min(0)],
      }),
    });
  }

  addJob() {
    this.jobsArray.push(
      this.createJobGroup({
        position: null,
        company: null,
        years: null,
      })
    );
  }

  removeJob(index: number) {
    this.jobsArray.removeAt(index);
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log('Dynamic form value:', this.form.value);
  }
}
