import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndusrtiesServe } from './indusrties-serve';

describe('IndusrtiesServe', () => {
  let component: IndusrtiesServe;
  let fixture: ComponentFixture<IndusrtiesServe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndusrtiesServe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndusrtiesServe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
