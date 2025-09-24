import { useCallback } from 'react'
import { useLoadingState } from '../loading-state/useLoadingState'
import { useErrorHandler } from '../error-handler/useErrorHandler'

interface UseAsyncOperationReturn {
  loading: boolean
  error: string | null
  execute: <T>(fn: () => Promise<T>) => Promise<T | null>
  clearError: () => void
}

export const useAsyncOperation = (): UseAsyncOperationReturn => {
  const { loading, withLoading } = useLoadingState()
  const { error, handleError, clearError } = useErrorHandler()

  const execute = useCallback(async <T>(fn: () => Promise<T>): Promise<T | null> => {
    // Clear previous error before starting new operation
    clearError()
    try {
      return await withLoading(fn)
    } catch (err) {
      handleError(err)
      return null
    }
  }, [withLoading, handleError, clearError])

  return {
    loading,
    error,
    execute,
    clearError
  }
}