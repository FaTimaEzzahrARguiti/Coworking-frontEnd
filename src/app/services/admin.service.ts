import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service'; // تأكدي من المسار الصحيح

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8090/api';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // جلب اسم الـ Coworking Space بناءً على Admin ID
  getCoworkingSpace(adminId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/space?adminId=${adminId}`, {
      headers: this.getHeaders()
    });
  }

  // جلب عدد الـ Salles بناءً على Admin ID
  getRooms(adminId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/room?adminId=${adminId}`, {
      headers: this.getHeaders()
    });
  }

  // جلب الـ Réservations بناءً على Admin ID
  getReservations(adminId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/reservations?adminId=${adminId}`, {
      headers: this.getHeaders()
    });
  }
}
