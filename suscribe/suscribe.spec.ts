import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Suscribe } from './suscribe';

describe('Suscribe', () => {
  let component: Suscribe;
  let fixture: ComponentFixture<Suscribe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Suscribe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Suscribe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
