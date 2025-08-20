import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { BaseInput } from '../../../shared/components/base-input/base-input';

@Component({
  selector: 'app-route-manager',
  imports: [ReactiveFormsModule, BaseInput],
  templateUrl: './route-manager.html',
})
export class RouteManager implements OnInit, OnDestroy {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly destroy$ = new Subject<void>();
  public filterForm = this.formBuilder.group({
    code: [''],
    name: [''],
    numberEntity: [''],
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
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((values) => {
        const queryParams = this.buildQueryParams(values);
        this.updateQueryParams(queryParams);
      });
  }

  private buildQueryParams(values: any): Record<string, string> {
    const queryParams: Record<string, string> = {};

    Object.entries(values).forEach(([key, value]) => {
      if (value && String(value).trim()) {
        queryParams[key] = String(value);
      }
    });

    return queryParams;
  }

  private updateQueryParams(queryParams: Record<string, string>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
