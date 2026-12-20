import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect, type PropsWithChildren } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { RenovationPaths } from '@/components/renovation-paths';

const api = vi.hoisted(() => ({ scrollNext: vi.fn(), scrollPrev: vi.fn(), on: vi.fn(), off: vi.fn() }));
vi.mock('@tanstack/react-router', () => ({ Link: ({ children }: PropsWithChildren) => <a>{children}</a> }));
vi.mock('@/components/ui/carousel', () => ({
  Carousel: ({ children, setApi }: PropsWithChildren<{ setApi: (value: typeof api) => void }>) => {
    useEffect(() => { setApi(api); }, [setApi]);
    return <div>{children}</div>;
  },
  CarouselContent: ({ children }: PropsWithChildren) => <div>{children}</div>,
  CarouselItem: ({ children }: PropsWithChildren) => <div>{children}</div>,
  CarouselNext: () => <button>Next slide</button>,
  CarouselPrevious: () => <button>Previous slide</button>,
}));
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); vi.clearAllMocks(); });
function media(compact: boolean, reduced: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({ matches: query.includes('max-width') ? compact : reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() }) as unknown as MediaQueryList);
}
it('rotates mobile and tablet renovation options every 1.5 seconds and stops when paused', () => {
  vi.useFakeTimers();
  media(true, false);
  render(<RenovationPaths />);
  act(() => vi.advanceTimersByTime(1499));
  expect(api.scrollNext).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1));
  expect(api.scrollNext).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole('button', { name: 'Pause renovation options' }));
  act(() => vi.advanceTimersByTime(4500));
  expect(api.scrollNext).toHaveBeenCalledTimes(1);
});
it.each([[false, false], [true, true]])('does not rotate when compact=%s and reduced motion=%s', (compact, reduced) => {
  vi.useFakeTimers();
  media(compact, reduced);
  render(<RenovationPaths />);
  act(() => vi.advanceTimersByTime(4500));
  expect(api.scrollNext).not.toHaveBeenCalled();
});