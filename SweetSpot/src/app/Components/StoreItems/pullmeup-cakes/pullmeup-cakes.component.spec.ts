import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PullmeupCakesComponent } from './pullmeup-cakes.component';

describe('PullmeupCakesComponent', () => {
  let component: PullmeupCakesComponent;
  let fixture: ComponentFixture<PullmeupCakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PullmeupCakesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PullmeupCakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
