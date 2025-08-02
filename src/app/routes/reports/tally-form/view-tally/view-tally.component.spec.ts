import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTallyComponent } from './view-tally.component';

describe('ViewTallyComponent', () => {
  let component: ViewTallyComponent;
  let fixture: ComponentFixture<ViewTallyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewTallyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewTallyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
