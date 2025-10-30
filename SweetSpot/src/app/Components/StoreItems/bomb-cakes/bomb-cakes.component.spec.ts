import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BombCakesComponent } from './bomb-cakes.component';

describe('BombCakesComponent', () => {
  let component: BombCakesComponent;
  let fixture: ComponentFixture<BombCakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BombCakesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BombCakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
