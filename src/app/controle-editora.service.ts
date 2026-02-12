import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root',
})
export class ControleEditoraService {
  editoras: Array<Editora> = [
    { codEditora: 1, nome: 'O`Reilly' },
    { codEditora: 2, nome: 'No Starch Press' },
    { codEditora: 3, nome: 'McGraw-Hill Education' },
  ];

  constructor() {}

  getEditoras(): Array<Editora> {
    return this.editoras;
  }

  getNomeEditora(codEditora: number): string {
    return (
      this.editoras.filter((editora) => editora.codEditora === codEditora)[0]
        ?.nome || ''
    );
  }
}
