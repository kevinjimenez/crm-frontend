import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { BaseButtonIcon } from '../../../shared/components/base-button-icon/base-button-icon';
import { BaseButton } from '../../../shared/components/base-button/base-button';
import { BaseInput } from '../../../shared/components/base-input/base-input';
import { CopyIcon } from '../../../shared/icons/copy-icon';
import { EditIcon } from '../../../shared/icons/edit-icon';
import { EyeIcon } from '../../../shared/icons/eye-icon';
import { TrashIcon } from '../../../shared/icons/trash-icon';
interface FilterForm {
  code: string | null;
  name: string | null;
  numberEntity: string | null;
}

@Component({
  selector: 'app-route-manager',
  imports: [
    ReactiveFormsModule,
    BaseInput,
    EditIcon,
    EyeIcon,
    CopyIcon,
    TrashIcon,
    BaseButtonIcon,
    BaseButton,
  ],
  templateUrl: './route-manager.html',
})
export class RouteManager implements OnInit, OnDestroy {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  mockSelectOptions = [
    {
      key: 'Uno',
      value: 1,
    },
    {
      key: 'dos',
      value: 2,
    },
    {
      key: 'tres',
      value: 3,
    },
  ];

  private readonly destroy$ = new Subject<void>();
  public filterForm = this.formBuilder.group({
    code: '',
    name: '',
    numberEntity: '',
  });

  ngOnInit(): void {
    this.initializeQueryParamSync();
    this.initializeFormToQueryParamSync();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeQueryParamSync(): void {
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const formValue = {
        code: params['code'] || '',
        name: params['name'] || '',
        numberEntity: params['numberEntity'] || '',
      };
      this.filterForm.patchValue(formValue, { emitEvent: false });
    });
  }

  private initializeFormToQueryParamSync(): void {
    this.filterForm.valueChanges
      .pipe(debounceTime(250), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((values) => {
        const queryParams = this.buildQueryParams(values);
        this.updateQueryParams(queryParams);
      });
  }

  private buildQueryParams(values: Partial<FilterForm>): Record<string, string> {
    const queryParams: Record<string, string> = {};

    Object.entries(values).forEach(([key, value]) => {
      if (value && String(value).trim()) {
        queryParams[key] = String(value);
      }
    });

    return queryParams;
  }

  private updateQueryParams(queryParams: Record<string, string>): void {
    console.log({ queryParams });
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { ...queryParams },
      replaceUrl: true,
    });
  }

  public viewSubRoutes() {
    console.log('viewSubRoutes');
  }

  public editRoute() {
    console.log('viewSubRoutes');
  }

  public removeRoute() {}

  public copyRoute() {}
}
