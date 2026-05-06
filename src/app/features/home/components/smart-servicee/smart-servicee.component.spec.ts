import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartServiceeComponent } from './smart-servicee.component';

describe('SmartServiceeComponent', () => {
  let component: SmartServiceeComponent;
  let fixture: ComponentFixture<SmartServiceeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartServiceeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartServiceeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
