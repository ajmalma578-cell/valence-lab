import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectCursorVariant,
  getCursorStyles,
  CursorVariant,
} from './cursorUtils';

// Minimal mock DOM node for testing detectCursorVariant
function createMockElement(tagName: string, attributes: Record<string, string> = {}, parent?: any): any {
  const node: any = {
    tagName: tagName.toUpperCase(),
    attributes,
    parentElement: parent || null,
    getAttribute(name: string) {
      return attributes[name] || null;
    },
    hasAttribute(name: string) {
      return name in attributes;
    },
    closest(selector: string) {
      let current: any = this;
      const selectors = selector.split(',').map((s) => s.trim().toLowerCase());

      while (current) {
        const curTag = current.tagName.toLowerCase();
        for (const s of selectors) {
          if (s === curTag) return current;
          if (s.startsWith('.') && current.attributes.class?.includes(s.slice(1))) return current;
          if (s.startsWith('[role=') && current.attributes.role === s.match(/\[role="?([^"\]]+)"?\]/)?.[1]) return current;
          if (s.includes('input') && curTag === 'input') {
            const type = current.attributes.type || 'text';
            if (s.includes(':not([type="submit"])') && (type === 'submit' || type === 'button')) continue;
            return current;
          }
          if (s.includes('[data-testid') && current.attributes['data-testid']?.includes('card')) return current;
          if (s.includes('[data-interactive="card"]') && current.attributes['data-interactive'] === 'card') return current;
          if (s.includes('[data-interactive="button"]') && current.attributes['data-interactive'] === 'button') return current;
        }
        current = current.parentElement;
      }
      return null;
    },
  };
  return node;
}

test('detectCursorVariant returns default for null element', () => {
  assert.equal(detectCursorVariant(null), 'default');
});

test('detectCursorVariant identifies button and link elements', () => {
  const btn = createMockElement('button');
  assert.equal(detectCursorVariant(btn), 'button');

  const link = createMockElement('a', { href: '#' });
  assert.equal(detectCursorVariant(link), 'button');

  const spanInsideBtn = createMockElement('span', {}, btn);
  assert.equal(detectCursorVariant(spanInsideBtn), 'button');

  const tabRole = createMockElement('div', { role: 'tab' });
  assert.equal(detectCursorVariant(tabRole), 'button');
});

test('detectCursorVariant identifies article and service cards', () => {
  const card = createMockElement('article', { 'data-testid': 'service-card-1' });
  assert.equal(detectCursorVariant(card), 'card');

  const headingInsideCard = createMockElement('h3', {}, card);
  assert.equal(detectCursorVariant(headingInsideCard), 'card');
});

test('detectCursorVariant prioritizes text inputs for clear typing', () => {
  const textInput = createMockElement('input', { type: 'text' });
  assert.equal(detectCursorVariant(textInput), 'input');

  const textarea = createMockElement('textarea');
  assert.equal(detectCursorVariant(textarea), 'input');
});

test('getCursorStyles returns expanded dimensions and brand colors on interactive elements', () => {
  const defaultStyles = getCursorStyles('default', false);
  const buttonStyles = getCursorStyles('button', false);
  const cardStyles = getCursorStyles('card', false);
  const inputStyles = getCursorStyles('input', false);

  assert.ok(buttonStyles.ringSize > defaultStyles.ringSize, 'Button ring should expand over default');
  assert.ok(cardStyles.ringSize > buttonStyles.ringSize, 'Card ring should expand even more');
  assert.equal(buttonStyles.ringBorderColor, '#1557F5');
  assert.equal(cardStyles.label, 'EXPLORE');
  assert.ok(inputStyles.ringSize < defaultStyles.ringSize, 'Input ring should contract to avoid blocking text');
});

test('getCursorStyles applies scale down on mouse down for tactile click feedback', () => {
  const restingButton = getCursorStyles('button', false);
  const clickedButton = getCursorStyles('button', true);

  assert.ok(clickedButton.scale < restingButton.scale, 'Clicked button should pop down in scale');
});
