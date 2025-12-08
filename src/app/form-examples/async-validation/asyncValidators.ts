import { inject } from '@angular/core';
import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  Observable,
  of,
  switchMap,
} from 'rxjs';
import { FakeEmailApiService } from './fake-email-api.service';

export function emailUniqueValidator(): AsyncValidatorFn {
  const emailApi = inject(FakeEmailApiService);
  return (control: AbstractControl): Observable<Record<string, any> | null> => {
    const raw = control.value as string | null;

    if (!raw || control.hasError('email')) {
      return of(null);
    }

    return of(raw).pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap((value) =>
        emailApi.checkEmailTaken(value).pipe(
          map((isTaken) => (isTaken ? { emailTaken: true } : null)),
          catchError(() => of(null))
        )
      )
    );
  };
}
