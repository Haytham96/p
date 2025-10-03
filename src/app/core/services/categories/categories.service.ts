import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private readonly httpClien = inject(HttpClient);

  getAllCategories(): Observable<any> {
    return this.httpClien.get(environment.baseUrl + 'categories');
  }
}
