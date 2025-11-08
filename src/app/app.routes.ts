import { Routes } from '@angular/router';
import { HomePage } from './+page/home-page/home-page';
import { AboutPage } from './+page/about-page/about-page';
import { SupportPage } from './+page/support-page/support-page';

export const routes: Routes = [
{path:'Home',component:HomePage},
{path:'About',component:AboutPage},
{path:'Support',component:SupportPage},
{path:'',redirectTo:'/Home',pathMatch:'full'}
];
