import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ShowcaseUiStore } from '../../stores/showcase.store';
import { ButtonSpecimenPageComponent } from './button-specimen.component';

describe('ButtonSpecimenPageComponent', () => {
  beforeEach(() => {
    TestBed.inject(ShowcaseUiStore).reset();
  });

  it('renders the interactive stage and increments pressCount when clicked', () => {
    const fixture = TestBed.createComponent(ButtonSpecimenPageComponent);
    fixture.detectChanges();

    const store = TestBed.inject(ShowcaseUiStore);
    const stageButton = fixture.nativeElement.querySelector(
      '.specimen__canvas button',
    ) as HTMLButtonElement;

    expect(store.pressCount()).toBe(0);
    stageButton.click();
    fixture.detectChanges();

    expect(store.pressCount()).toBe(1);
    expect(fixture.nativeElement.querySelector('.specimen__telemetry')?.textContent).toContain('1');
  });
});
