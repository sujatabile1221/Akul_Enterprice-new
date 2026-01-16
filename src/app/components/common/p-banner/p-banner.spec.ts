import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PBanner } from './p-banner';

describe('PBanner', () => {
  let component: PBanner;
  let fixture: ComponentFixture<PBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PBanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PBanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
