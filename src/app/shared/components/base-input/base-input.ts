import { Component, input } from '@angular/core';
import { FileInput } from './file-input/file-input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextInput } from './text-input/text-input';
import { SelectInput, SelectOption } from './select-input/select-input';
export type InputType = 'text' | 'file' | 'select';

@Component({
  selector: 'base-input',
  imports: [ReactiveFormsModule, FileInput, TextInput, SelectInput],
  templateUrl: './base-input.html',
})
export class BaseInput {
  public type = input<InputType>('text');
  public label = input<string>('');
  public required = input<boolean>(false);
  public containerClass = input<string>();
  public control = input<FormControl>(new FormControl());
  public helpText = input<string>();
  public placeholder = input<string>('');
  public options = input<SelectOption[]>([]);
}
