import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/models/Produto.model';
import { ProdutoService } from 'src/app/produto.service';

@Component({
  selector: 'app-lista-produto',
  templateUrl: './lista-produto.component.html',
  styleUrls: ['./lista-produto.component.css']
})
export class ListaProdutoComponent implements OnInit {

  // CORRIGIDO: Inicializado como um array vazio de produtos
  public produtos: Produto[] = [];

  constructor(private _produtoService: ProdutoService) { }

  ngOnInit(): void {
    this.listarProdutos();
  }

  listarProdutos(): void {
    this._produtoService.getProdutos()
      .subscribe(
        retornaProduto => {
          // CORRIGIDO: O serviço já traz a lista pronta no formato correto.
          // Basta repassar os dados direto, sem usar o "new Produto" ou o ".map"
          this.produtos = retornaProduto;
        },
        err => {
          console.error("Erro ao listar produtos", err);
        }
      );
  }

  excluir(id: any): void {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      this._produtoService.removerProduto(id).subscribe(
        () => {
          alert("Produto excluído com sucesso!");
          this.listarProdutos(); // Atualiza a lista na tela após excluir
        },
        err => {
          console.error("Erro ao excluir", err);
        }
      );
    }
  }
}