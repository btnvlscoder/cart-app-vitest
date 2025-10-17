import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ProductCardView } from './ProductCardView'

describe('ProductCardView', () => {
//vi es una función que viene de Vitest. Es una abreviatura de Vitest Instance
//se utiliza para crear mocks y otras utilidades para pruebas
  const mockHandler = vi.fn()
  const productProps = {
    id: 1,
    name: 'Café en grano',
    description: '500g de café colombiano',
    price: 7990,
    handler: mockHandler,
  }

  it('muestra correctamente los datos del producto', () => {
    render(<ProductCardView {...productProps} />)

    expect(screen.getByText('Café en grano')).toBeInTheDocument()
    expect(screen.getByText('500g de café colombiano')).toBeInTheDocument()
    expect(screen.getByText('$ 7990')).toBeInTheDocument()
  })

  it('llama al handler con el producto al hacer clic en "Agregar"', () => {
    render(<ProductCardView {...productProps} />)

    const button = screen.getByText('Agregar')
    fireEvent.click(button)

    expect(mockHandler).toHaveBeenCalledTimes(1)
    expect(mockHandler).toHaveBeenCalledWith({
      id: 1,
      name: 'Café en grano',
      description: '500g de café colombiano',
      price: 7990,
    })
  })
})