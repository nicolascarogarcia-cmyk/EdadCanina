import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioEdad } from './formulario-edad';

describe('FormularioEdad', () => {
  let component: FormularioEdad;
  let fixture: ComponentFixture<FormularioEdad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioEdad],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioEdad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
