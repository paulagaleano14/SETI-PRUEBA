import { Component, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MutantService } from './mutant';

@Component({
  selector: 'app-mutant-detector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mutant-detector.html',
  styleUrls: ['./mutant-detector.css']
})
export class MutantDetectorComponent {

  dnaInput = "";
  result: string | null = null;
  resultClass: "mutant" | "human" | "error" | null = null;
  loading = false;

  constructor(
    private mutantService: MutantService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  //Ejemplo dummy
  setSample() {
    this.dnaInput =
      `ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA
TCACTG`;
}

  //Vaidacion del Dna
  validateDNA(dna: string[]): string | null {
    const n = dna.length;
    if (n < 4) return "El ADN debe tener al menos 4 filas.";

    // NxN
    if (!dna.every(row => row.length === n)) {
      return "El ADN debe ser una matriz NxN.";
    }

    // Solo A/T/C/G
    const regex = /^[ATCG]+$/;
    if (!dna.every(row => regex.test(row))) {
      return "El ADN contiene caracteres inválidos.";
    }

    return null;
  }

  //Algoritmo para detectar si es mutante
  isMutantLocal(dna: string[]): boolean {
    const N = dna.length;

    const check = (x: number, y: number, dx: number, dy: number): boolean => {
      const base = dna[x][y];
      for (let k = 1; k < 4; k++) {
        const nx = x + dx * k;
        const ny = y + dy * k;
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) return false;
        if (dna[nx][ny] !== base) return false;
      }
      return true;
    };

    let count = 0;

    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const dirs = [[0,1],[1,0],[1,1],[1,-1]];
        for (const [dx, dy] of dirs) {
          if (check(i, j, dx, dy)) {
            count++;
            if (count > 1) return true;
          }
        }
      }
    }
    return false;
  }

  //Función que llama a detectar si es humano o mutante
  checkDNA() {
    this.loading = true;
    this.result = null;
    this.cdr.detectChanges();

    const dnaArray = this.dnaInput
      .split("\n")
      .map(l => l.trim())
      .filter(l => l.length > 0);

    const validation = this.validateDNA(dnaArray);

    if (validation) {
      this.loading = false;
      this.result = validation;
      this.resultClass = "error";
      return;
    }

    // Llamada al backend
    this.mutantService.checkMutant(dnaArray).subscribe({
      next: res => {
        this.ngZone.run(() => {
          this.loading = false;
          this.result = res.isMutant
            ? "🧬 ADN MUTANTE DETECTADO"
            : "🧍 ADN HUMANO";

          this.resultClass = res.isMutant ? "mutant" : "human";
          this.cdr.detectChanges();
        });
      },
      error: () => {
        this.loading = false;
        this.result = "Error al analizar el ADN";
        this.resultClass = "error";
        this.cdr.detectChanges();
      }
    });
  }

  onInput() {
    if (this.dnaInput.trim().length === 0) {
      this.result = null;
      this.resultClass = null;
      this.cdr.detectChanges();
    }
  }
}
