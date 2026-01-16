import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryProduct } from './gallery-product';

describe('GalleryProduct', () => {
  let component: GalleryProduct;
  let fixture: ComponentFixture<GalleryProduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GalleryProduct]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GalleryProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
