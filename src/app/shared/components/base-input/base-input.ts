import { Component, input } from '@angular/core';
import { FileInput } from './file-input/file-input';

@Component({
  selector: 'base-input',
  imports: [FileInput],
  templateUrl: './base-input.html',
})
export class BaseInput {
  public type = input<'text' | 'file'>('text');
}
