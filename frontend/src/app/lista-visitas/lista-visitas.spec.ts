import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaVisitas } from './lista-visitas';

describe('ListaVisitas', () => {
  let component: ListaVisitas;
  let fixture: ComponentFixture<ListaVisitas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaVisitas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaVisitas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
