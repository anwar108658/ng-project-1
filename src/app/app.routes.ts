import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Projects } from './pages/projects/projects';
import { NotFound } from './pages/not-found/not-found';
import { Todo } from './proj/todo/todo';
import { Counter } from './proj/counter/counter';

export const routes: Routes = [
    {path:"",redirectTo:'/home',pathMatch:'full'},
    {path:"home",component:Home},
    {path:"about",component:About},
    {path:"contact",component:Contact},
    {path:"projects",component:Projects,children:[{path:"todo",component:Todo},{path:"counter",component:Counter}]},
    {path:"**",component:NotFound}
];
