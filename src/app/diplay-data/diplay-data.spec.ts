import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiplayData } from './diplay-data';

describe('DiplayData', () => {
  let component: DiplayData;
  let fixture: ComponentFixture<DiplayData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiplayData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiplayData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
