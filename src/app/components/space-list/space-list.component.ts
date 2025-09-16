import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {SpaceListService} from "../../services/space-list.service";
import {CoworkingSpaceDTO} from "../../Model/CoworkingSpaceDTO.model";

@Component({
  selector: 'app-space-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './space-list.component.html',
  styleUrls: ['./space-list.component.css']
})
export class SpaceListComponent implements OnInit {
  displayedColumns: string[] = ['name', 'address', 'capacity', 'actions'];
  spaces: CoworkingSpaceDTO[] = [];

  constructor(private spaceService: SpaceListService) {}

  ngOnInit(): void {
    this.loadSpaces();
  }

  loadSpaces(): void {
    this.spaceService.getAllSpaces().subscribe({
      next: (data) => {
        this.spaces = data;
        console.log('Les espaces sont chargé:', this.spaces);
      },
      error: (error) => {
        console.error('Erreur dans le chargement des espaces:', error);
      }
    });
  }

  deleteSpace(id: number | undefined): void {
    if (!id) {
      console.error("⚠️ ID de l'espace est null !");
      return;
    }

    if (confirm('Est-ce que vous voulez vraiment supprimer cet espace?')) {
      this.spaceService.deleteSpace(id).subscribe({
        next: () => {
          console.log(`✅ L'espace ${id} est supprimé.`);
          this.loadSpaces();
        },
        error: (error) => {
          console.error('Erreur suppression:', error);
        }
      });
    }
  }


  editSpace(id: number): void {
    console.log(`${id}`);
    // Tqder tzid router.navigate hna
  }
}
