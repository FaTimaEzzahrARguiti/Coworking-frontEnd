import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {CoworkingSpaceDTO} from "../Model/CoworkingSpaceDTO.model";


@Injectable({
  providedIn: 'root'
})
export class SpaceListService {
  private apiUrl = 'http://localhost:8090/api/space';

  constructor(private http: HttpClient) { }
  getAllSpaces(): Observable<CoworkingSpaceDTO[]> {
    return this.http.get<CoworkingSpaceDTO[]>(this.apiUrl);
  }

  createSpace(space: CoworkingSpaceDTO): Observable<CoworkingSpaceDTO> {
    return this.http.post<CoworkingSpaceDTO>(this.apiUrl, space);
  }


  getSpaceById(id: number): Observable<CoworkingSpaceDTO> {
    return this.http.get<CoworkingSpaceDTO>(`${this.apiUrl}/${id}`);
  }


  updateSpace(id: number, space: CoworkingSpaceDTO): Observable<CoworkingSpaceDTO> {
    return this.http.put<CoworkingSpaceDTO>(`${this.apiUrl}/${id}`, space);
  }


  deleteSpace(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
