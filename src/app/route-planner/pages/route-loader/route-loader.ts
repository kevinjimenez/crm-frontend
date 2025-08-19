import { Component } from '@angular/core';
import { BaseInput } from '../../../shared/components/base-input/base-input';
import { BaseButton } from '../../../shared/components/base-button/base-button';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-route-loader',
  imports: [BaseInput, BaseButton],
  templateUrl: './route-loader.html',
})
export class RouteLoader {
  public file = new FormControl(null, [Validators.required]);

  public downloadRoutes(): void {
    console.log(this.file.value);
  }
}
