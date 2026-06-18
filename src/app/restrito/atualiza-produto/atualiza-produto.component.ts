import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/models/Produto.model';
import { ProdutoService } from 'src/app/produto.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-atualiza-produto',
  templateUrl: './atualiza-produto.component.html',
  styleUrls: ['./atualiza-produto.component.css']
})
export class AtualizaProdutoComponent implements OnInit {

  public produtoId: any = 0;

  // CORRIGIDO: Inicializado como objeto sem usar "new" com parâmetros
  public produto: Produto = {
    id: 0,
    produto: '',
    descricao: '',
    foto: '',
    preco: 0
  };

  constructor(
    private _produtoService: ProdutoService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) {
    this._activatedRoute.params.subscribe(params => this.produtoId = params['id']);
  }

  ngOnInit(): void {
    this.listarProduto();
  }

  listarProduto(): void {
    this._produtoService.getProduto(this.produtoId)
      .subscribe((res: any) => {
        // Se a sua API retorna uma array mesmo buscando por id, usamos res[0]
        const item = res[0] ? res[0] : res;

        // CORRIGIDO: Atribuindo os dados no formato de objeto simples
        this.produto = {
          id: item.id,
          produto: item.produto,
          descricao: item.descricao,
          foto: item.foto,
          preco: item.preco
        };
      });
  }

  atualizar(id: any) {
    this._produtoService.atualizarProduto(id, this.produto).subscribe(
      () => {
        alert("Produto atualizado com sucesso!");
        // CORRIGIDO: Limpando o objeto usando chaves
        this.produto = { id: 0, produto: "", descricao: "", foto: "", preco: 0 };
        this._router.navigate(["/restrito/lista"]);
      },
      err => {
        console.log("erro ao atualizar", err);
      }
    );
  }
}