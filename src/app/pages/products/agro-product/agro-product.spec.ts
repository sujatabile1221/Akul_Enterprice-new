import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgroProduct } from './agro-product';

describe('AgroProduct', () => {
  let component: AgroProduct;
  let fixture: ComponentFixture<AgroProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgroProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgroProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
