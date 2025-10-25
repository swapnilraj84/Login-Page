import BackButton from '../common/BackButton'
import Button from '../common/Button'

export default function SignupForm({ 
  selectedRole, 
  formData, 
  onInputChange, 
  onSignup, 
  onBack 
}) {
  return (
    <div>
      <BackButton onClick={onBack} />

      <h2 className="text-2xl font-bold text-gray-800 mb-2">Sign Up as {selectedRole}</h2>
      <p className="text-gray-600 mb-6">Create your new account</p>

      <div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={onInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your password"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={onInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Re-enter your password"
          />
        </div>

        <Button
          onClick={onSignup}
          variant="success"
          fullWidth
        >
          Sign Up
        </Button>
      </div>
    </div>
  )
}