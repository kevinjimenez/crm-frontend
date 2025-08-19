import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'file-input',
  imports: [ReactiveFormsModule],
  templateUrl: './file-input.html',
})
export class FileInput {
  public label = input<string>('');
  public required = input<boolean>(false);
  public containerClass = input<string>();
  public control = input<FormControl>(new FormControl());

  public onFileChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const files = target.files;
    this.control().setValue(files);
  }
}
