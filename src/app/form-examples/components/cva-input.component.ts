import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-fancy-input',
  imports: [],
  template: `
    <label
      class="fancy-label"
      [class.fancy-label--error]="hasError()"
      [class.fancy-label--disabled]="disabled()"
    >
      <span class="fancy-label__text">
        {{ label() }}
        @if (requiredMark()) {
        <span class="fancy-label__required">*</span>
        }
      </span>

      <input
        class="fancy-input"
        [class.fancy-input--error]="hasError()"
        [class.fancy-input--disabled]="disabled()"
        [type]="type()"
        [value]="value() ?? ''"
        [disabled]="disabled()"
        (input)="onInput($event)"
        (blur)="onBlur()"
      />
    </label>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FancyInputComponent),
      multi: true,
    },
  ],
  styles: `
  .fancy-label {
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
}

.fancy-label--error .fancy-label__text {
  color: #e53935;
}

.fancy-label--disabled {
  opacity: 0.6;
}

.fancy-input {
  padding: 4px 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
}

.fancy-input--error {
  border-color: #e53935;
}

.fancy-label__required {
  color: #e53935;
  margin-left: 4px;
}

  `,
})
export class FancyInputComponent implements ControlValueAccessor {
  // Inputs "de diseño", NO forman parte del CVA
  label = input<string>('Campo');
  type = input<'text' | 'email' | 'password'>('text');

  // Estado visual que viene desde el padre
  hasError = input(false);
  requiredMark = input(false);

  // Estado interno como signals
  private _value = signal<string | null>(null);
  private _disabled = signal(false);

  // Expuestos al template
  value = this._value;
  disabled = this._disabled;

  // Callbacks que Angular va a registrar
  private onChange: (value: string | null) => void = () => {};
  private onTouched: () => void = () => {};

  // ------- Métodos del ControlValueAccessor -------

  writeValue(value: string | null): void {
    // Angular llama esto cuando cambia el FormControl desde afuera
    this._value.set(value);
  }

  registerOnChange(fn: (value: string | null) => void): void {
    // Angular nos pasa una función para avisarle cuando cambie el valor
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    // Angular nos pasa una función para avisarle cuando el control es "touched"
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled.set(isDisabled);
  }

  // ------- Eventos de la UI interna -------

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const newValue = target.value;

    // 1) actualizamos nuestro estado interno (signal)
    this._value.set(newValue);

    // 2) notificamos a Angular Forms
    this.onChange(newValue);
  }

  onBlur(): void {
    // Cuando pierdo el foco, le digo a Angular que estoy "touched"
    this.onTouched();
  }
}
