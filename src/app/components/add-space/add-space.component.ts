import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CoworkingSpaceService } from '../../services/coworking-space.service';
import {AuthService} from "../../services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-add-space',
  templateUrl: './add-space.component.html',
  styleUrls: ['./add-space.component.css']
})
export class AddSpaceComponent {
  spaceForm: FormGroup;
  successMsg = '';
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private spaceService: CoworkingSpaceService,
    private authService: AuthService,
    private router: Router
  ) {
    this.spaceForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      description: [''],
      image: ['']
    });
  }

  onSubmit() {
    if (this.spaceForm.invalid) return;

    const user = this.authService.getUser();
    if (!user) {
      console.error("⚠️ Aucun utilisateur connecté !");
      return;
    }

    const newSpace = {
      ...this.spaceForm.value,
      adminId: user.id
    };

    this.spaceService.addSpace(newSpace).subscribe({
      next: (res) => {
        console.log("Space ajouté ✅ :", res);
        this.router.navigate(['/space']);
      },
      error: (err) => {
        console.error("Erreur ajout espace ❌:", err);
      }
    });
  }}
