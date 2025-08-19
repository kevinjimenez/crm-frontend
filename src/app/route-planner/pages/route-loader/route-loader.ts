import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { BaseButton } from '../../../shared/components/base-button/base-button';
import { BaseInput } from '../../../shared/components/base-input/base-input';

@Component({
  selector: 'app-route-loader',
  imports: [BaseInput, BaseButton],
  templateUrl: './route-loader.html',
})
export class RouteLoader {
  public file = new FormControl(null);

  public uploadRoutes(): void {
    console.log(this.file.value);
  }

  public downloadRoutes(): void {
    console.log(this.file.value);
  }
}
