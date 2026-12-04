import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Role } from '../../shared/types/Role';
import { addRole } from '../services/roleService';
import { useAuth } from '@clerk/react';

export function useRoleForm(
  onRoleAdded: (role: Role) => void
) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [roleName, setRoleName] = useState('');
  const [error, setError] = useState('');

  const { getToken } = useAuth();

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError('');

    try {
      const token = await getToken();

      if (!token) {
        setError('Authentication required. Please sign in.');
        return;
      }

      const result = await addRole(
        {
          firstName,
          lastName,
          role: roleName,
        },
        token
      );

      if (result.error || !result.role) {
        setError(result.error || 'Failed to add role.');
        return;
      }

      onRoleAdded(result.role);

      setFirstName('');
      setLastName('');
      setRoleName('');
      setError('');
    } catch {
      setError('Something went wrong. Please try again.');
    }
  }

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    roleName,
    setRoleName,
    error,
    handleSubmit,
  };
}
