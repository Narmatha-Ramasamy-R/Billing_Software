import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InterBillGeerationComponent } from './inter-bill-geeration.component';

describe('InterBillGeerationComponent', () => {
  let component: InterBillGeerationComponent;
  let fixture: ComponentFixture<InterBillGeerationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InterBillGeerationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InterBillGeerationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
