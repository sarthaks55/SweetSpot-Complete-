import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EgglessCakesComponent } from './eggless-cakes.component';

describe('EgglessCakesComponent', () => {
  let component: EgglessCakesComponent;
  let fixture: ComponentFixture<EgglessCakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EgglessCakesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EgglessCakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
