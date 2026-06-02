import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vaga } from '../model/vaga.model';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  // Atributo
  private apiUrl = 'http://localhost:3029/vagas'; // caminho da API

  constructor(private http: HttpClient) {}

  // Métodos API (GET, POST, PUT, DELETE)

  // GET
  getVagas(): Observable<Vaga[]> {
    return this.http.get<Vaga[]>(this.apiUrl);
  }

  // POST
  postVaga(vaga: Vaga): Observable<Vaga[]> {
    return this.http.post<Vaga[]>(this.apiUrl, vaga);
  }

  // PUT
  putVaga(id: any, vaga: Vaga): Observable<Vaga[]> {
    const urlUpdate = `${this.apiUrl}/${id}`;
    return this.http.put<Vaga[]>(urlUpdate, vaga);
  }

  // DELETE
  deleteVaga(id: number): Observable<void> {
    const urlDelete = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(urlDelete);
  }
}
