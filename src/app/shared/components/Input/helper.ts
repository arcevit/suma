export const inputVariants: Record<InputVariant, string> = {
  default: 'border border-gray-300 focus:border-blue-500',
  filled: 'bg-gray-100 border border-gray-300 focus:border-blue-500 focus:bg-white',
  outlined: 'border-2 border-gray-400 focus:border-blue-600',
  error: 'border border-red-500 bg-red-50 focus:border-red-600',
};

export type InputVariant = 'default' | 'filled' | 'outlined' | 'error';
