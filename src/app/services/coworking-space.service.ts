import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CoworkingSpaceService {
  private baseUrl = 'http://localhost:8090/api/space';

  constructor(private http: HttpClient) {}

  addSpace(space: any): Observable<any> {
    return this.http.post(this.baseUrl, space);
  }


}
