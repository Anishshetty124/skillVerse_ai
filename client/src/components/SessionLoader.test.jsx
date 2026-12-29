// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import SessionLoader from './SessionLoader';

afterEach(cleanup);

describe('SessionLoader', () => {
  it('renders the session loading state', () => {
    render(<SessionLoader />);

    expect(screen.getByRole('heading', { name: 'Your workspace is getting ready' })).toBeInTheDocument();
    expect(screen.getByText('Checking your session...')).toBeInTheDocument();
  });
});
