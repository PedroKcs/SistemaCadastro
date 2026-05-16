import { useToastStore } from '~/stores/toastStore'

export const useToast = () => {
  const toastStore = useToastStore()

  const success = (message: string) => {
    toastStore.addToast(message, 'success', 3000)
  }

  const error = (message: string) => {
    toastStore.addToast(message, 'error', 4000)
  }

  const info = (message: string) => {
    toastStore.addToast(message, 'info', 3000)
  }

  const warning = (message: string) => {
    toastStore.addToast(message, 'warning', 3000)
  }

  const loading = (message: string) => {
    return toastStore.addToast(message, 'loading', 0)
  }

  const dismiss = (id: number) => {
    toastStore.removeToast(id)
  }

  return {
    success,
    error,
    info,
    warning,
    loading,
    dismiss,
  }
}
