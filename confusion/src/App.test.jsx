import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';
import { DISHES } from './shared/dishes';
import { COMMENTS } from './shared/comments';
import { PROMOTIONS } from './shared/promotions';
import { LEADERS } from './shared/leaders';

const fixtures = { dishes: DISHES, comments: COMMENTS, promotions: PROMOTIONS, leaders: LEADERS };
let container;

beforeEach(() => {
  window.history.replaceState({}, '', '/home');
  vi.stubGlobal('fetch', vi.fn(async url => ({
    ok: true,
    json: async () => fixtures[new URL(url).pathname.slice(1)],
  })));
  container = document.createElement('div');
  document.body.append(container);
});

afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(container); });
  container.remove();
  vi.unstubAllGlobals();
});

test('renders API-backed home content and navigates to the menu', async () => {
  await act(async () => { ReactDOM.render(<App />, container); });
  expect(container.textContent).toContain('Uthappizza');
  expect(container.textContent).toContain('Weekend Grand Buffet');
  expect(fetch).toHaveBeenCalledTimes(4);
  const menuLink = container.querySelector('nav a[href="/menu"]');
  act(() => { menuLink.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 })); });
  expect(window.location.pathname).toBe('/menu');
  expect(container.textContent).toContain('Zucchipakoda');
});

test('renders a directly opened dish route with comments', async () => {
  window.history.replaceState({}, '', '/menu/0');
  await act(async () => { ReactDOM.render(<App />, container); });
  expect(container.textContent).toContain('Uthappizza');
  expect(container.textContent).toContain('Comments');
  expect(container.textContent).toContain(COMMENTS.find(comment => comment.dishId === 0).comment);
});

test('keeps the page visible while the API loads and when it is unavailable', async () => {
  let failRequest;
  const pending = new Promise((_, reject) => { failRequest = reject; });
  fetch.mockImplementation(() => pending);
  act(() => { ReactDOM.render(<App />, container); });
  expect(container.querySelector('nav')).not.toBeNull();
  expect(container.textContent).toContain('Loading');
  await act(async () => failRequest(new Error('API unavailable')));
  expect(container.querySelector('nav')).not.toBeNull();
  expect(container.textContent).toContain('API unavailable');
});
