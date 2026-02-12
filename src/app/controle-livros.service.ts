import { Injectable } from '@angular/core';
import { Livro } from './livro';

const baseURL = 'http://localhost:3030/livros';

interface LivroMongo {
  _id: string;
  titulo: string;
  codEditora: number;
  resumo: string;
  autores: string[];
}

@Injectable({
  providedIn: 'root',
})
export class ControleLivrosService {
  constructor() {}

  async obterLivros(): Promise<Array<Livro>> {
    const response = await fetch(baseURL);
    const livrosMongo: LivroMongo[] = await response.json();
    return livrosMongo.map(
      (livro) =>
        new Livro(
          livro._id,
          livro.titulo,
          livro.resumo,
          livro.autores,
          livro.codEditora,
        ),
    );
  }

  async incluir(livro: Livro): Promise<boolean> {
    const livroMongo: LivroMongo = {
      _id: '',
      titulo: livro.titulo,
      codEditora: livro.codEditora,
      resumo: livro.resumo,
      autores: livro.autores,
    };
    const response = await fetch(baseURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(livroMongo),
    });
    return (await response.json()).ok;
  }

  async excluir(codigo: string): Promise<boolean> {
    const response = await fetch(`${baseURL}/${codigo}`, { method: 'DELETE' });
    return (await response.json()).ok;
  }
}
