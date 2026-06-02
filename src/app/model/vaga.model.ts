export class Vaga {
  // Atributos da classe Vaga
  id: number = 0;
  nome: string = '';
  foto: string = '';
  descricao: string = '';
  salario: number = 0;

  // Construtor encurtado da classe Vaga
  constructor(id: number, nome: string, foto: string, descricao: string, salario: number) {}

  // Métodos da classe Vaga

  // toMap converte a instância da classe Vaga em um objeto de chave-valor
  toMap(): { [key: string]: any } {
    return {
      id: this.id,
      nome: this.nome,
      foto: this.foto,
      descricao: this.descricao,
      salario: this.salario,
    };
  }

  // fromMap cria uma instância da classe Vaga a partir de um objeto de chave-valor
  fromMap(map: any): Vaga {
    return new Vaga(map.id, map.nome, map.foto, map.descricao, map.salario);
  }
}
