import { Vaga } from './vaga.model';

describe('Vaga', () => {
  it('should create an instance', () => {
    expect(new Vaga(0, '', '', '', 0)).toBeTruthy();
  });
});
