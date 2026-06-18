import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Produto } from 'src/app/models/Produto.model';
import { ProdutoService } from 'src/app/produto.service';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.component.html',
  styleUrls: ['./cadastro-produto.component.css']
})
export class CadastroProdutoComponent implements OnInit {

  public produto: Produto = {
    id: "",
    produto: '',
    descricao: '',
    foto: '',
    preco: 0
  };

  constructor(
    private _produtoService: ProdutoService,
    private _router: Router
  ) { }

  ngOnInit(): void {
  }

  cadastrar(): void {
    this.produto.id = Number(this.produto.id);

    this._produtoService.cadastrarProduto(this.produto).subscribe(
      () => {
        alert("Produto cadastrado com sucesso!");
        this._router.navigate(["/restrito/lista"]);
      },
      err => {
        alert("Erro ao cadastrar produto");
        console.error(err);
      }
    );
  }

}