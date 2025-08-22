import { Component, input, output } from '@angular/core';

@Component({
  selector: 'base-button',
  imports: [],
  templateUrl: './base-button.html',
})
export class BaseButton {
  public label = input<string>('');
  public disabled = input<boolean>(false);
  public prefixIcon = input<boolean>(false);
  public suffixIcon = input<boolean>(false);

  public onClick = output();
}
