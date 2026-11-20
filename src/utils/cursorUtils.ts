/**
 * Utility functions for custom cursor interaction detection and state management.
 */

export type CursorVariant = 'default' | 'button' | 'card' | 'input';

export interface CursorState {
  variant: CursorVariant;
  isMouseDown: boolean;
  isVisible: boolean;
}

/**
 * Determines the cursor variant based on the hovered DOM element.
 * Follows progressive enhancement: checks text inputs, then cards, then buttons/links.
 */
export function detectCursorVariant(target: Element | null): CursorVariant {
  if (!target) return 'default';

  // Text inputs & form controls require unobstructed visibility
  if (
    target.closest(
      'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea, select'
    )
  ) {
    return 'input';
  }

  // Interactive cards: service cards, portfolio demo cards, solution blueprint cards
  if (
    target.closest(
      'article, [data-interactive="card"], [data-testid*="service-card"], [data-testid*="project-card"], .perspective-container'
    )
  ) {
    return 'card';
  }

  // Clickable interactive controls: buttons, links, tabs, switches
  if (
    target.closest(
      'button, a, [role="button"], [role="tab"], [data-interactive="button"], .cursor-pointer'
    )
  ) {
    return 'button';
  }

  return 'default';
}

/**
 * Checks if the current environment supports a fine-pointer (mouse/trackpad).
 * Returns false on mobile touch screens to avoid unwanted custom cursor artifacts.
 */
export function isFinePointerDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(pointer: fine)').matches;
}

/**
 * Returns visual dimensions and style parameters for the cursor variant.
 */
export function getCursorStyles(variant: CursorVariant, isMouseDown: boolean) {
  switch (variant) {
    case 'button':
      return {
        ringSize: 52,
        dotSize: 8,
        ringBorderColor: '#1557F5',
        ringBgColor: 'rgba(21, 87, 245, 0.16)',
        dotColor: '#1557F5',
        scale: isMouseDown ? 0.85 : 1.15,
        label: '',
      };
    case 'card':
      return {
        ringSize: 66,
        dotSize: 10,
        ringBorderColor: '#1557F5',
        ringBgColor: 'rgba(21, 87, 245, 0.12)',
        dotColor: '#1557F5',
        scale: isMouseDown ? 0.88 : 1.25,
        label: 'EXPLORE',
      };
    case 'input':
      return {
        ringSize: 20,
        dotSize: 4,
        ringBorderColor: 'rgba(21, 87, 245, 0.4)',
        ringBgColor: 'transparent',
        dotColor: '#1557F5',
        scale: 0.7,
        label: '',
      };
    case 'default':
    default:
      return {
        ringSize: 34,
        dotSize: 6,
        ringBorderColor: 'rgba(21, 87, 245, 0.55)',
        ringBgColor: 'rgba(21, 87, 245, 0.04)',
        dotColor: '#1557F5',
        scale: isMouseDown ? 0.8 : 1,
        label: '',
      };
  }
}
