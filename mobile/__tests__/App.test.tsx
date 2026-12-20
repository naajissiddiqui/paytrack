/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { paymentApi } from '../src/services/paymentApi';
import { store } from '../src/store/store';

afterEach(() => {
  store.dispatch(paymentApi.util.resetApiState());
});

test('renders PayTrack app cleanly without crashing', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(<App />);
    await new Promise<void>((resolve) => setTimeout(resolve, 20));
  });

  expect(renderer?.toJSON()).not.toBeNull();

  await ReactTestRenderer.act(async () => {
    renderer?.unmount();
  });
});
