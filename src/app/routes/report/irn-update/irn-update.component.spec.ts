import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IrnUpdateComponent } from './irn-update.component';

describe('IrnUpdateComponent', () => {
  let component: IrnUpdateComponent;
  let fixture: ComponentFixture<IrnUpdateComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IrnUpdateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IrnUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
