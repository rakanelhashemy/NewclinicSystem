import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastrecordComponent } from './pastrecord.component';

describe('PastrecordComponent', () => {
  let component: PastrecordComponent;
  let fixture: ComponentFixture<PastrecordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastrecordComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastrecordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
