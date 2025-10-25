import BackButton from '../common/BackButton'
import Button from '../common/Button'

export default function LoginForm({ 
  selectedRole, 
  formData, 
  onInputChange, 
  onLogin, 
  onSignupClick, 
  onForgotPassword, 
  onBack 
}) {
  return (
    <div>
      <BackButton onClick={onBack} />

      <h2 className="text-2xl font-bold text-gray-800 mb-2">Login as {selectedRole}</h2>
      <p className="text-gray-600 mb-6">Enter your credentials to continue</p>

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

        <div className="mb-6">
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

        <Button
          onClick={onLogin}
          variant="primary"
          fullWidth
          className="mb-4"
        >
          Login
        </Button>

        <div className="flex justify-between items-center">
          <button
            onClick={onSignupClick}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            New User? Sign Up
          </button>
          <button
            onClick={onForgotPassword}
            className="text-gray-600 hover:text-gray-800 text-sm"
          >
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  )
}