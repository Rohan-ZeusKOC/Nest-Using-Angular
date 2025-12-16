import { Routes } from '@angular/router';
import { Buisness } from './Pages/buisness/buisness';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { Locomotive } from './Pages/buisness/locomotive/locomotive';
import { Aerospace } from './Pages/buisness/aerospace/aerospace';
import { Cybersecurity } from './Pages/buisness/cybersecurity/cybersecurity';
import { DataEngineering } from './Pages/buisness/data-engineering/data-engineering';
import { DevOPS } from './Pages/buisness/devops/devops';
import { Consulting } from './Pages/buisness/consulting/consulting';

export const routes: Routes = [
{path:'Buisness',component:Buisness},
{path:'Home',component:Home},
{path:'Contact',component:Contact},
{path:'Locomotive',component:Locomotive},
{path:'AeroSpace',component:Aerospace},
{path:'DataEngineering',component:DataEngineering},
{path:'CyberSecurity',component:Cybersecurity},
{path:'DevOPS',component:DevOPS},
{path:'Consulting',component:Consulting}
];
