import { Routes } from '@angular/router';
import { Bienvenida } from './bienvenida/bienvenida';
import { Login } from './login/login';
import { Register } from './register/register';
import { Sobremi } from './sobremi/sobremi';
import { Error } from './error/error';


export const routes: Routes = [
    {path:"bienvenida", component: Bienvenida},
    {path:"login", component: Login},
    {path:"register", component: Register},
    {path:"sobremi", component: Sobremi},
    {path:"**", component: Error},


];
