import { render, screen } from '@testing-library/react'
import Button from './Button'

test('muestra el texto del botón', () => {
  render(<Button label="Click me" />)
  expect(screen.getByText('Click me')).toBeDefined()
})
