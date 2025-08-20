import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
export interface SelectOption {
  key: string;
  value: string | number;
}

@Component({
  selector: 'select-input',
  imports: [ReactiveFormsModule],
  templateUrl: './select-input.html',
})
export class SelectInput {
  public label = input<string>('');
  public required = input<boolean>(false);
  public containerClass = input<string>();
  public control = input<FormControl>(new FormControl());
  public helpText = input<string>();
  public placeholder = input<string>('');
  public options = input<SelectOption[]>([]);
}
