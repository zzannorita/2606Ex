const VARIANT_CLASSES = {
  primary: 'bg-primary text-white hover:bg-primary-dark disabled:bg-gray-300 disabled:text-gray-500',
  secondary: 'bg-white text-primary border border-primary hover:bg-primary-light',
  ghost: 'bg-transparent text-gray-600 border border-gray-200 hover:bg-gray-50',
  danger: 'bg-white text-red-500 border border-red-300 hover:bg-red-50',
};

function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}

export default Button;
