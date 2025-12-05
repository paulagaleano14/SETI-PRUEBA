import { Component } from '@angular/core';
import { MutantDetectorComponent } from './mutant-detector';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MutantDetectorComponent],
  template: `<app-mutant-detector></app-mutant-detector>`
})
export class AppComponent {}
