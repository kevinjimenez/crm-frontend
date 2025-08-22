import { Component, input, output } from '@angular/core';

@Component({
  selector: 'base-button-icon',
  imports: [],
  templateUrl: './base-button-icon.html',
})
export class BaseButtonIcon {
  public disabled = input<boolean>(false);

  public onClick = output();
}
