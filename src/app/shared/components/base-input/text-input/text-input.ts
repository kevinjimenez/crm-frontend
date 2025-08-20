import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'text-input',
  imports: [ReactiveFormsModule],
  templateUrl: './text-input.html',
})
export class TextInput {
  public label = input<string>('');
  public required = input<boolean>(false);
  public containerClass = input<string>();
  public control = input<FormControl>(new FormControl());
  public helpText = input<string>();
  public placeholder = input<string>('');
}
