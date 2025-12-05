import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MutantService {

  constructor(private http: HttpClient) {}

  checkMutant(dna: string[]): Observable<{ isMutant: boolean }> {
    return this.http.post<{ isMutant: boolean }>(
      '/api/isMutant',
      { dna }
    );
  }
}
