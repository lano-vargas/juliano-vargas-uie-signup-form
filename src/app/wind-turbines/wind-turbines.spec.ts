import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WindTurbines } from './wind-turbines';

describe('WindTurbines', () => {
  let component: WindTurbines;
  let fixture: ComponentFixture<WindTurbines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WindTurbines],
    }).compileComponents();

    fixture = TestBed.createComponent(WindTurbines);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
