import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { authService } from '../../services/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      await authService.forgotPassword(data.email);
      toast.success('Password reset link sent!');
      setIsSent(true);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to send reset link');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Check your inbox</h3>
        <p className="text-sm text-gray-600 mb-6">We've sent a password reset link to your email.</p>
        <Link to="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <>
      <h3 className="text-2xl font-bold text-center text-gray-900 mb-2">Reset Password</h3>
      <p className="text-sm text-center text-gray-600 mb-6">
        Enter your email and we'll send you a link to reset your password.
      </p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email address</label>
          <div className="mt-1">
            <Input
              type="email"
              {...register('email', { required: 'Email is required' })}
              error={errors.email?.message}
            />
          </div>
        </div>

        <div>
          <Button type="submit" variant="primary" className="w-full" disabled={isLoading}>
            {isLoading ? 'Sending...' : 'Send Reset Link'}
          </Button>
        </div>
      </form>

      <div className="mt-6 text-center text-sm text-gray-600">
        <Link to="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
          Back to login
        </Link>
      </div>
    </>
  );
};

export default ForgotPassword;
