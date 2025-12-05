import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MutantDetector } from './mutant-detector';

describe('MutantDetector', () => {
  let component: MutantDetector;
  let fixture: ComponentFixture<MutantDetector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MutantDetector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MutantDetector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
