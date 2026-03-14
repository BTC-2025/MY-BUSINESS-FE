import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { authService } from '../../services/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ChangePassword = () => {
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const newPassword = watch('newPassword');

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      await authService.updatePassword(data.currentPassword, data.newPassword);
      toast.success('Password updated successfully');
      reset(); // clear form
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Change Password</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Current Password</label>
          <div className="mt-1">
            <Input
              type="password"
              {...register('currentPassword', { required: 'Current password is required' })}
              error={errors.currentPassword?.message}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">New Password</label>
          <div className="mt-1">
            <Input
              type="password"
              {...register('newPassword', { 
                required: 'New password is required',
                minLength: { value: 6, message: 'Minimum length is 6 characters'}
              })}
              error={errors.newPassword?.message}
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
           <div className="mt-1">
             <Input
               type="password"
               {...register('confirmPassword', {
                 validate: value => value === newPassword || "The passwords do not match"
               })}
               error={errors.confirmPassword?.message}
             />
           </div>
        </div>

        <div className="pt-2">
          <Button type="submit" variant="primary" className="w-full" disabled={isLoading}>
            {isLoading ? 'Updating...' : 'Update Password'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
