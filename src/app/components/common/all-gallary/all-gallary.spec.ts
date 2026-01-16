import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllGallary } from './all-gallary';

describe('AllGallary', () => {
  let component: AllGallary;
  let fixture: ComponentFixture<AllGallary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllGallary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllGallary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
