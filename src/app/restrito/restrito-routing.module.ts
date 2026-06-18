import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InicioComponent } from '../inicio/inicio.component';
import { LoginComponent } from '../login/login.component';
import { RestritoComponent } from './restrito.component'; 
import { ListaProdutoComponent } from './lista-produto/lista-produto.component';
import { CadastroProdutoComponent } from './cadastro-produto/cadastro-produto.component';
import { AtualizaProdutoComponent } from './atualiza-produto/atualiza-produto.component';
import { GuardGuard } from '../guard.guard';

const routes: Routes = [
    { path: 'inicio', component: InicioComponent },
    { path: 'login', component: LoginComponent },
    { path: 'restrito', component: RestritoComponent },
    {path: 'restrito',component: RestritoComponent, canActivate: [GuardGuard]},
    { path: '', redirectTo: '/inicio', pathMatch: 'full' },
    {
    path: 'restrito',
    component: RestritoComponent, 
    children: [
      { path: 'lista', component: ListaProdutoComponent },
      { path: 'cadastro', component: CadastroProdutoComponent },
      { path: 'atualizar/:id', component: AtualizaProdutoComponent },
      { path: '', redirectTo: 'lista', pathMatch: 'full' } 
    ]
  }

];

@NgModule({
    imports: [RouterModule.forChild(routes)], 
    exports: [RouterModule]
})
export class RestritoRoutingModule { } 