import { useState } from 'react'
import RoleSelection from '../components/auth/RoleSelection'
import LoginForm from '../components/auth/LoginForm'
import SignupForm from '../components/auth/SignupForm'
import AuthLayout from '../components/auth/AuthLayout'
import backgroundImage from '../assets/background.jpg'

export default function AuthPage() {
  const [currentView, setCurrentView] = useState('role-selection')
  const [selectedRole, setSelectedRole] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleRoleSelection = (role) => {
    setSelectedRole(role)
    setCurrentView('login')
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleLogin = () => {
    console.log('Login as:', selectedRole, formData)
    alert(`Logging in as ${selectedRole} with email: ${formData.email}`)
  }

  const handleSignup = () => {
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }
    console.log('Signup as:', selectedRole, formData)
    alert(`Signing up as ${selectedRole} with email: ${formData.email}`)
  }

  const handleForgotPassword = () => {
    alert('Password reset link will be sent to your email')
  }

  const resetToRoleSelection = () => {
    setCurrentView('role-selection')
    setSelectedRole('')
    setFormData({ email: '', password: '', confirmPassword: '' })
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <AuthLayout>
          {currentView === 'role-selection' && (
            <RoleSelection onRoleSelect={handleRoleSelection} />
          )}

          {currentView === 'login' && (
            <LoginForm
              selectedRole={selectedRole}
              formData={formData}
              onInputChange={handleInputChange}
              onLogin={handleLogin}
              onSignupClick={() => setCurrentView('signup')}
              onForgotPassword={handleForgotPassword}
              onBack={resetToRoleSelection}
            />
          )}

          {currentView === 'signup' && (
            <SignupForm
              selectedRole={selectedRole}
              formData={formData}
              onInputChange={handleInputChange}
              onSignup={handleSignup}
              onBack={() => setCurrentView('login')}
            />
          )}
        </AuthLayout>
      </div>
    </div>
  )
}