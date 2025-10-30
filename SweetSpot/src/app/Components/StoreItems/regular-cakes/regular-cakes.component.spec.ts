import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegularCakesComponent } from './regular-cakes.component';

describe('RegularCakesComponent', () => {
  let component: RegularCakesComponent;
  let fixture: ComponentFixture<RegularCakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegularCakesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RegularCakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
