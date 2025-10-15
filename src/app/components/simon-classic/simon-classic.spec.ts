import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimonClassic } from './simon-classic';

describe('SimonClassic', () => {
  let component: SimonClassic;
  let fixture: ComponentFixture<SimonClassic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimonClassic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimonClassic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
