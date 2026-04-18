import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillBubbleGridComponent } from './skill-bubble-grid.component';

describe('SkillBubbleGridComponent', () => {
  let component: SkillBubbleGridComponent;
  let fixture: ComponentFixture<SkillBubbleGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SkillBubbleGridComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillBubbleGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
