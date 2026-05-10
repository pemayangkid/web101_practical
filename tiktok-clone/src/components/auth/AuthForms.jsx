'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../contexts/authContext';
import toast from 'react-hot-toast';

export function LoginForm({ onSuccess, onSwitchToSignup }) {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      await login(data.email, data.password);
      toast.success('Logged in successfully!');
      onSuccess?.();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Log in</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input
            {...register('email', { required: 'Email is required' })}
            type="email"
            placeholder="Email"
            className="w-full border rounded p-2"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <input
            {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Min 8 characters' } })}
            type="password"
            placeholder="Password"
            className="w-full border rounded p-2"
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white py-2 rounded">
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        Don't have an account?{' '}
        <button onClick={onSwitchToSignup} className="text-blue-500 hover:underline">Sign up</button>
      </p>
    </div>
  );
}

export function SignupForm({ onSuccess, onSwitchToLogin }) {
  const { register: registerUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      await registerUser(data.username, data.email, data.password);
      toast.success('Account created!');
      onSuccess?.();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Sign up</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <input
            {...register('username', { required: 'Username is required' })}
            placeholder="Username"
            className="w-full border rounded p-2"
          />
          {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
        </div>
        <div>
          <input
            {...register('email', { required: 'Email is required' })}
            type="email"
            placeholder="Email"
            className="w-full border rounded p-2"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <input
            {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Min 8 characters' } })}
            type="password"
            placeholder="Password"
            className="w-full border rounded p-2"
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>
        <div>
          <input
            {...register('confirmPassword', { validate: val => val === watch('password') || 'Passwords do not match' })}
            type="password"
            placeholder="Confirm Password"
            className="w-full border rounded p-2"
          />
          {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
        </div>
        <button type="submit" disabled={loading} className="w-full bg-blue-500 text-white py-2 rounded">
          {loading ? 'Creating account...' : 'Sign up'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        Already have an account?{' '}
        <button onClick={onSwitchToLogin} className="text-blue-500 hover:underline">Log in</button>
      </p>
    </div>
  );
}