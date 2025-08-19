import { Component, input } from '@angular/core';
import { FileInput } from './file-input/file-input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'base-input',
  imports: [FileInput, ReactiveFormsModule],
  templateUrl: './base-input.html',
})
export class BaseInput {
  public type = input<'text' | 'file'>('text');
  public label = input<string>('');
  public required = input<boolean>(false);
  public containerClass = input<string>();
  public control = input<FormControl>(new FormControl());
}
