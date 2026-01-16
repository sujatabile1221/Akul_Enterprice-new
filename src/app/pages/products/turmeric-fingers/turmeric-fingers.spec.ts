import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurmericFingers } from './turmeric-fingers';

describe('TurmericFingers', () => {
  let component: TurmericFingers;
  let fixture: ComponentFixture<TurmericFingers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurmericFingers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurmericFingers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
