import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonemasterComponent } from './zonemaster.component';

describe('ZonemasterComponent', () => {
  let component: ZonemasterComponent;
  let fixture: ComponentFixture<ZonemasterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ZonemasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ZonemasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
