import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignerCakesComponent } from './designer-cakes.component';

describe('DesignerCakesComponent', () => {
  let component: DesignerCakesComponent;
  let fixture: ComponentFixture<DesignerCakesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignerCakesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DesignerCakesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
