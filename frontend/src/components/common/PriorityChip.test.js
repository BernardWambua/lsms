import { fireEvent, render, screen } from '@testing-library/react';
import { Chip } from '@mui/material';
import PriorityChip from './PriorityChip';
import { PRIORITIES } from '../../utils/levels';

// React reports errors thrown inside event handlers to window instead of the
// caller, so collect them to make a click that throws fail the test.
function clickAndCollectErrors(element) {
  const errors = [];
  const onError = (event) => {
    errors.push(event.error);
    event.preventDefault();
  };
  window.addEventListener('error', onError);
  try {
    fireEvent.click(element);
  } finally {
    window.removeEventListener('error', onError);
  }
  return errors;
}

test.each(Object.keys(PRIORITIES))('clicking the %s priority chip does not throw', (priority) => {
  render(<PriorityChip priority={priority} />);
  const chip = screen.getByText(PRIORITIES[priority].label);
  expect(clickAndCollectErrors(chip)).toEqual([]);
});

test('an unknown priority falls back to Not assessed and is safe to click', () => {
  render(<PriorityChip priority="bogus" />);
  expect(clickAndCollectErrors(screen.getByText('Not assessed'))).toEqual([]);
});

// @mui/material 7.1.1 called onClick unconditionally, so every chip without a
// handler threw "onClick is not a function" when clicked. Guard the version we use.
test('a plain MUI Chip with no onClick is safe to click', () => {
  render(<Chip label="Status" />);
  expect(clickAndCollectErrors(screen.getByText('Status'))).toEqual([]);
});
