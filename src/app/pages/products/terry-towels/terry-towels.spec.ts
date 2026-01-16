import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerryTowels } from './terry-towels';

describe('TerryTowels', () => {
  let component: TerryTowels;
  let fixture: ComponentFixture<TerryTowels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerryTowels]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerryTowels);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
