import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

jest.mock('react-calendar-timeline', () => function MockTimeline({ groups, items, onItemSelect }) {
  return (
    <div data-testid="timeline">
      <span>{groups.length} groups</span>
      {items.map((item) => (
        <button key={item.id} onClick={() => onItemSelect(item.id)} type="button">
          {item.title}
        </button>
      ))}
    </div>
  );
});

test('renders the scheduler operations board with status-se mapping', async () => {
  render(<App />);

  expect(await screen.findByText(/scheduler operations board/i)).toBeInTheDocument();
  expect(await screen.findByTestId('timeline')).toBeInTheDocument();
  expect(screen.getAllByText(/status-se/i).length).toBeGreaterThan(0);
});

test('selects a booking from the timeline', async () => {
  render(<App />);

  const booking = await screen.findByRole('button', { name: /install prep/i });
  fireEvent.click(booking);

  await waitFor(() => {
    expect(screen.getByRole('heading', { name: /install prep/i })).toBeInTheDocument();
  });
});
