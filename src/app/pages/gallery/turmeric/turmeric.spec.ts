import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Turmeric } from './turmeric';

describe('Turmeric', () => {
  let component: Turmeric;
  let fixture: ComponentFixture<Turmeric>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Turmeric]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Turmeric);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
