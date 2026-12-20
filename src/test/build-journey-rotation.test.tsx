import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BuildJourney } from '@/components/build-journey';

vi.mock('@tanstack/react-router', () => ({ Link: ({ children }: PropsWithChildren) => <a>{children}</a> }));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('automatic build journey', () => {
  it('advances every six seconds and loops after Handover', () => {
    vi.useFakeTimers();
    render(<BuildJourney />);
    expect(screen.getByRole('button', { name: 'Pause stages' })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole('button', { name: 'Stage 2: Plan' })).toHaveAttribute('aria-pressed', 'true');
    act(() => vi.advanceTimersByTime(36000));
    expect(screen.getByRole('button', { name: 'Stage 8: Handover' })).toHaveAttribute('aria-pressed', 'true');
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole('button', { name: 'Stage 1: Imagine' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('pauses and resumes with visible controls, and pauses when a stage is selected', () => {
    vi.useFakeTimers();
    render(<BuildJourney />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause stages' }));
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole('button', { name: 'Stage 1: Imagine' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Play stages' }));
    act(() => vi.advanceTimersByTime(6000));
    expect(screen.getByRole('button', { name: 'Stage 2: Plan' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Stage 4: Execute' }));
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole('button', { name: 'Stage 4: Execute' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Play stages' })).toBeInTheDocument();
  });

  it('does not autoplay when reduced motion is preferred', () => {
    vi.useFakeTimers();
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    render(<BuildJourney />);
    act(() => vi.advanceTimersByTime(12000));
    expect(screen.getByRole('button', { name: 'Stage 1: Imagine' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Play stages' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next stage' }));
    expect(screen.getByRole('button', { name: 'Stage 2: Plan' })).toHaveAttribute('aria-pressed', 'true');
  });
});