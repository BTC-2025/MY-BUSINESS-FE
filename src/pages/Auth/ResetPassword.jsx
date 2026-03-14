import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { authService } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ResetPassword = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { token } = useParams();
  const setCredentials = useAuthStore((state) => state.setCredentials);

  const password = watch('password');

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const res = await authService.resetPassword(token, data.password);
      setCredentials(res.data.user, res.token);
      toast.success('Password has been reset successfully!');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to reset password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">Create New Password</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">New Password</label>
          <div className="mt-1">
            <Input
              type="password"
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 6, message: 'Minimum length is 6 characters'}
              })}
              error={errors.password?.message}
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
           <div className="mt-1">
             <Input
               type="password"
               {...register('confirmPassword', {
                 validate: value => value === password || "The passwords do not match"
               })}
               error={errors.confirmPassword?.message}
             />
           </div>
        </div>

        <div>
          <Button type="submit" variant="primary" className="w-full" disabled={isLoading}>
            {isLoading ? 'Resetting...' : 'Reset Password'}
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

export default ResetPassword;
