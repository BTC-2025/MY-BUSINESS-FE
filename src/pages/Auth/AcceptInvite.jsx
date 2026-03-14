import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { teamService } from '../../services/teamService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const AcceptInvite = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      // Backend handles whether they already exist or not. If they don't, we send the password and name payload.
      await teamService.acceptInvite(token, {
        name: data.name,
        password: data.password
      });
      toast.success('Invitation accepted! You can now log in.');
      navigate('/auth/login', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to accept invitation. Link might be expired.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h3 className="text-2xl font-bold text-center text-gray-900 mb-2">You've Been Invited!</h3>
      <p className="text-sm text-center text-gray-600 mb-6">
        Complete your account setup to join the team. If you already have an account, just click Accept (or fill in password if required).
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <div className="mt-1">
            <Input
              type="text"
              placeholder="(Required if new user)"
              {...register('name')}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Set Password</label>
          <div className="mt-1">
            <Input
              type="password"
              placeholder="(Required if new user)"
              {...register('password')}
            />
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" variant="primary" className="w-full" disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Accept Invitation'}
          </Button>
        </div>
      </form>

      <div className="mt-6 text-center text-sm text-gray-600">
        <Link to="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
          Return to login
        </Link>
      </div>
    </>
  );
};

export default AcceptInvite;
