import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalhestoryComponent } from './medicalhestory.component';

describe('MedicalhestoryComponent', () => {
  let component: MedicalhestoryComponent;
  let fixture: ComponentFixture<MedicalhestoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalhestoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalhestoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
