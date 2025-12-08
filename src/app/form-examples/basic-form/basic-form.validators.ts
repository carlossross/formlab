// src/app/form-examples/basic-form/basic-form.validators.ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function requiredTrimmed(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string | null | undefined;

    // Si no hay valor, es inválido
    if (value == null) {
      return { requiredTrimmed: true };
    }

    // Si solo tiene espacios, también es inválido
    if (value.trim().length === 0) {
      return { requiredTrimmed: true };
    }

    // Si pasa los checks, es válido
    return null;
  };
}

export function minAge(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = control.value;

    //Permitimos campo vacío -> edad opcional
    if (raw == null || raw == '') {
      return null;
    }

    const value = Number(raw);

    // Si no se puede convertir a número, consideramos inválido
    if (Number.isNaN(value)) {
      return { minAge: { min, actual: raw } };
    }

    if (value < min) {
      return { minAge: { min, actual: value } };
    }

    return null;
  };
}
