export const BtnVariants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
  outline: 'border border-blue-600 text-blue-600 hover:bg-blue-50',
  ghost: 'text-gray-600 hover:bg-gray-100',
  default: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
};

export const btnBaseClasses =
  'px-4 py-2 rounded-lg font-semibold transition-colors duration-200 focus:outline-none';

export const disabledClasses = (isDisabled: boolean): string => {
  return isDisabled ? 'opacity-50 cursor-not-allowed' : '';
};
