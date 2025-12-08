import { Injectable } from '@angular/core';
import { map, Observable, timer } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FakeEmailApiService {
  // Lista de emails ya "ocupados"
  private readonly takenEmails = ['test@example.com', 'carlos@example.com', 'admin@example.com'];

  checkEmailTaken(email: string): Observable<boolean> {
    // Simulamos una llamada HTTP con retraso
    return timer(800).pipe(
      map(() => {
        const normalized = email.trim().toLowerCase();
        return this.takenEmails.includes(normalized);
      })
    );
  }
}
