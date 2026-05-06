import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalrecordComponent } from './medicalrecord.component';

describe('MedicalrecordComponent', () => {
  let component: MedicalrecordComponent;
  let fixture: ComponentFixture<MedicalrecordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicalrecordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicalrecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
