import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExtraItemsComponent } from './extra-items.component';

describe('ExtraItemsComponent', () => {
  let component: ExtraItemsComponent;
  let fixture: ComponentFixture<ExtraItemsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExtraItemsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ExtraItemsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
