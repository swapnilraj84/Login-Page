export default function Button({ 
  children, 
  onClick, 
  variant = 'primary', 
  fullWidth = false,
  className = ''
}) {
  const baseStyles = 'font-semibold py-3 rounded-lg transition duration-200'
  const widthStyles = fullWidth ? 'w-full' : ''
  
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
  }

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${widthStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}