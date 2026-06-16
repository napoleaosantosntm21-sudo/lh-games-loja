import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InicioComponent } from '../inicio/inicio.component';
import { LoginComponent } from '../login/login.component';
import { RestritoComponent } from './restrito.component'; // Corrigido o caminho relativo aqui
import { ListaProdutoComponent } from './lista-produto/lista-produto.component';
import { CadastroProdutoComponent } from './cadastro-produto/cadastro-produto.component';
import { AtualizaProdutoComponent } from './atualiza-produto/atualiza-produto.component';

const routes: Routes = [
    { path: 'inicio', component: InicioComponent },
    { path: 'login', component: LoginComponent },
    { path: 'restrito', component: RestritoComponent },
    { path: '', redirectTo: '/inicio', pathMatch: 'full' },
    {
    path: 'restrito',
    component: RestritoComponent, // O componente pai da área restrita
    children: [
      { path: 'lista', component: ListaProdutoComponent },
      { path: 'cadastro', component: CadastroProdutoComponent },
      { path: 'atualizar/:id', component: AtualizaProdutoComponent },
      { path: '', redirectTo: 'lista', pathMatch: 'full' } // Se acessar só /restrito, vai para a lista
    ]
  }

];

@NgModule({
    imports: [RouterModule.forChild(routes)], // Alterado para forChild por ser submódulo
    exports: [RouterModule]
})
export class RestritoRoutingModule { } // <--- CORRIGIDO O NOME AQUI