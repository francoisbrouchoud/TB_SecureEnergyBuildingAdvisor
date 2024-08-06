import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';
import { TrainingThemeComponent } from './training-theme/training-theme.component';
import { TrainingTopicComponent } from './training-topic/training-topic.component';
import { TrainingContentComponent } from './training-content/training-content.component';
import { BuildingDataComponent } from './building-data/building-data.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { AccountComponent } from './account/account.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { EditTrainingContentComponent } from './edit-training-content/edit-training-content.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'training-theme', component: TrainingThemeComponent },
  { path: 'building-data', component: BuildingDataComponent },
  { path: 'training-theme/:topic', component: TrainingTopicComponent },
  { path: 'training-theme/:topic/:id/:page', component: TrainingContentComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { 
    path : 'account/:id', 
    component: AccountComponent, 
    canActivate: [authGuard]
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [roleGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/edit-training/:id',
    component: EditTrainingContentComponent,
    canActivate: [roleGuard],
    data: { roles: ['Admin'] }
  },
];
