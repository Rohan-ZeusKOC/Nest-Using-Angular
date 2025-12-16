import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Buisness } from './buisness';

describe('Buisness', () => {
  let component: Buisness;
  let fixture: ComponentFixture<Buisness>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Buisness]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Buisness);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
