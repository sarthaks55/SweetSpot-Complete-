import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PinataCakesComponent } from './pinata-cakes.component';

describe('PinataCakesComponent', () => {
  let component: PinataCakesComponent;
  let fixture: ComponentFixture<PinataCakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PinataCakesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PinataCakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
