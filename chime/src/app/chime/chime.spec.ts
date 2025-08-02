import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chime } from './chime';

describe('Chime', () => {
  let component: Chime;
  let fixture: ComponentFixture<Chime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chime]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chime);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
