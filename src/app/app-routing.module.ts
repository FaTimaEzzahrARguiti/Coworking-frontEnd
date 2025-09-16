import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import {HomeComponent} from "./components/home/home.component";
import {SpaceListComponent} from "./components/space-list/space-list.component";
import {DashboardComponent} from "./components/dashboard/dashboard.component";
import {AddSpaceComponent} from "./components/add-space/add-space.component";

const routes: Routes = [
  { path: 'login', component: LoginComponent},
  { path: 'register', component: RegisterComponent},
  { path: '', component: HomeComponent},
  { path: 'home', component: HomeComponent},
  { path: 'space', component: SpaceListComponent},
  { path: 'admin', component: DashboardComponent},
  { path: 'addSpace', component: AddSpaceComponent}






];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
