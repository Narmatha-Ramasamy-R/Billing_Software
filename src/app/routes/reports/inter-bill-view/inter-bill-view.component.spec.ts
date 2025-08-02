import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InterBillViewComponent } from './inter-bill-view.component';

describe('InterBillViewComponent', () => {
  let component: InterBillViewComponent;
  let fixture: ComponentFixture<InterBillViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InterBillViewComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InterBillViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
