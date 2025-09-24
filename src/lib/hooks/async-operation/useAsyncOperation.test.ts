import { useAsyncOperation } from './useAsyncOperation'
import {renderHook} from "@testing-library/react"
import {act} from 'react'
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'

describe('useAsyncOperation', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('initializes with default state', () => {
    const { result } = renderHook(() => useAsyncOperation())

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('sets loading to true during async operation', async () => {
    const { result } = renderHook(() => useAsyncOperation())

    let resolvePromise: (value: string) => void
    const asyncOperation = () => new Promise<string>((resolve) => {
      resolvePromise = resolve
    })

    act(() => {
      result.current.execute(asyncOperation)
    })

    expect(result.current.loading).toBe(true)
    expect(result.current.error).toBe(null)

    await act(async () => {
      resolvePromise!('success')
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('handles successful async operation', async () => {
    const { result } = renderHook(() => useAsyncOperation())

    const asyncOperation = () => Promise.resolve('test data')

    let returnedValue: string | null
    await act(async () => {
      returnedValue = await result.current.execute(asyncOperation)
      expect(returnedValue).toBe('test data')
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe(null)
  })

  it('handles failed async operation', async () => {
    const { result } = renderHook(() => useAsyncOperation())

    const asyncOperation = () => Promise.reject(new Error('Test error'))

    await act(async () => {
      await result.current.execute(asyncOperation)
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe('Test error')
  })

  it('handles non-Error thrown values', async () => {
    const { result } = renderHook(() => useAsyncOperation())

    const asyncOperation = () => Promise.reject('String error')

    await act(async () => {
      await result.current.execute(asyncOperation)
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBe('String error')
  })

  it('clears error when clearError is called', async () => {
    const { result } = renderHook(() => useAsyncOperation())

    const asyncOperation = () => Promise.reject(new Error('Test error'))

    await act(async () => {
      await result.current.execute(asyncOperation)
    })

    expect(result.current.error).toBe('Test error')

    act(() => {
      result.current.clearError()
    })

    expect(result.current.error).toBe(null)
  })

  it('clears previous error on new execution', async () => {
    const { result } = renderHook(() => useAsyncOperation())

    // First operation fails
    const failingOperation = () => Promise.reject(new Error('First error'))
    await act(async () => {
      await result.current.execute(failingOperation)
    })
    expect(result.current.error).toBe('First error')

    // Second operation succeeds
    const successOperation = () => Promise.resolve('success')
    await act(async () => {
      await result.current.execute(successOperation)
    })

    expect(result.current.error).toBe(null)
    expect(result.current.loading).toBe(false)
  })
})