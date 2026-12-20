import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect, type PropsWithChildren } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { ConsumerBenefits } from '@/components/consumer-benefits';

const api = vi.hoisted(() => ({ scrollNext: vi.fn(), scrollPrev: vi.fn(), on: vi.fn(), off: vi.fn() }));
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

afterEach(() => { cleanup(); vi.useRealTimers(); vi.clearAllMocks(); });

it('rotates benefits every 1.5 seconds and keeps the pause control working', () => {
  vi.useFakeTimers();
  render(<ConsumerBenefits />);
  act(() => vi.advanceTimersByTime(1499));
  expect(api.scrollNext).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(1));
  expect(api.scrollNext).toHaveBeenCalledTimes(1);
  act(() => vi.advanceTimersByTime(1500));
  expect(api.scrollNext).toHaveBeenCalledTimes(2);
  fireEvent.click(screen.getByRole('button', { name: 'Pause benefits' }));
  act(() => vi.advanceTimersByTime(3000));
  expect(api.scrollNext).toHaveBeenCalledTimes(2);
});