import {Component, Input, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import {AuthService} from "../../services/auth.service";
import {AdminService} from "../../services/admin.service"; // إضافة Router


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  coworkingSpaceName: string = 'Loading...';
  totalRooms: number = 0;
  totalReservations: number = 0;
  reservations: any[] = [];
  adminId: number | null = null;
  @Input() title: string = '';
  @Input() value: string = '';
  @Input() icon: string = '';

  constructor(
    public authService: AuthService,
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user && user.role === 'ADMIN') {
      this.adminId = user.id;
      this.loadDashboardData();
    } else {
      console.error('No admin user found or user is not an admin');
      this.coworkingSpaceName = 'Error: Not an admin';
    }
  }

  loadDashboardData(): void {
    if (!this.adminId) return;

    this.adminService.getCoworkingSpace(this.adminId).subscribe(
      (data) => {
        this.coworkingSpaceName = data.name || 'Coworking Space';
      },
      (error) => {
        console.error('Error fetching coworking space', error);
        this.coworkingSpaceName = 'Error';
      }
    );

    this.adminService.getRooms(this.adminId).subscribe(
      (data) => {
        this.totalRooms = data.length;
      },
      (error) => {
        console.error('Error fetching rooms', error);
        this.totalRooms = 0;
      }
    );

    this.adminService.getReservations(this.adminId).subscribe(
      (data) => {
        this.reservations = data;
        this.totalReservations = data.length;
      },
      (error) => {
        console.error('Error fetching reservations', error);
        this.totalReservations = 0;
      }
    );
  }

  logout(): void {
    this.authService.removeAuthData();
    this.router.navigate(['/login']);
  }

  toggleSidebar() {
    const wrapper = document.getElementById('wrapper');
    if (wrapper) {
      wrapper.classList.toggle('toggled');
    }
  }
}
