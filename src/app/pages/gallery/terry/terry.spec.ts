import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Terry } from './terry';

describe('Terry', () => {
  let component: Terry;
  let fixture: ComponentFixture<Terry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Terry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Terry);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
