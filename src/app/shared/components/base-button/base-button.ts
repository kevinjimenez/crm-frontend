import { Component, input, output } from '@angular/core';

@Component({
  selector: 'base-button',
  imports: [],
  templateUrl: './base-button.html',
})
export class BaseButton {
  public label = input.required<string>();

  public onClick = output();
}
