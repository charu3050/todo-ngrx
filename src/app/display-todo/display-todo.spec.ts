import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayTodo } from './display-todo';

describe('DisplayTodo', () => {
  let component: DisplayTodo;
  let fixture: ComponentFixture<DisplayTodo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayTodo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayTodo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
