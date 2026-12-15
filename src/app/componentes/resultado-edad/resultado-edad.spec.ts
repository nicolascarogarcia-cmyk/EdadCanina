import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultadoEdad } from './resultado-edad';

describe('ResultadoEdad', () => {
  let component: ResultadoEdad;
  let fixture: ComponentFixture<ResultadoEdad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultadoEdad],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultadoEdad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
