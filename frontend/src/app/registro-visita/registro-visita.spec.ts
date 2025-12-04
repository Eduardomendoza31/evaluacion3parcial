import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroVisita } from './registro-visita';

describe('RegistroVisita', () => {
  let component: RegistroVisita;
  let fixture: ComponentFixture<RegistroVisita>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroVisita]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroVisita);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
