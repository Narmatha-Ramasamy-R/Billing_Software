import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonemappingComponent } from './zonemapping.component';

describe('ZonemappingComponent', () => {
  let component: ZonemappingComponent;
  let fixture: ComponentFixture<ZonemappingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ZonemappingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ZonemappingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
