import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FacilityAwbMappingComponent } from './facility-awb-mapping.component';

describe('FacilityAwbMappingComponent', () => {
  let component: FacilityAwbMappingComponent;
  let fixture: ComponentFixture<FacilityAwbMappingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FacilityAwbMappingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FacilityAwbMappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
