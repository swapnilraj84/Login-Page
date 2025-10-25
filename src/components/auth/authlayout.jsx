export default function AuthLayout({ children }) {
  return (
    <div
      // Core Glass-Morphism Styles
      className="relative 
                 bg-white bg-opacity-10
                 backdrop-blur-2xl 
                 border border-white border-opacity-20 
                 rounded-3xl 
                 w-full max-w-md p-8 overflow-hidden 
                 shadow-2xl" // Use Tailwind's shadow for a cleaner look
    >
      {/* The original custom box-shadow provided a key part of the 'glass' effect 
        with the white inset glow and a blurred background shadow. 
        We'll keep a slight shadow but rely more on the Tailwind classes above.
        The `shadow-2xl` class above already provides a good base. 
        If you want to keep the exact original look, use this style property:
      */}
      {/* <div 
        style={{ 
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.3)',
        }}
      > */}

      {/* Removed: 
        1. Gradient overlay for depth 
        2. Subtle inner glow 
        These were custom gradient effects, which you asked to remove.
      */}

      {/* Content remains inside a z-indexed div for visibility */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}