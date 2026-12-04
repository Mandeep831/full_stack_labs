import type { Department } from '../../shared/types/Department';
import { useAuth } from '@clerk/react';

interface EmployeeDirectoryProps {
  departments: Department[];
}

function EmployeeDirectory({ departments }: EmployeeDirectoryProps) {
  const { getToken } = useAuth();

  async function handleDelete(
    departmentName: string,
    firstName: string,
    lastName: string
  ) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${firstName} ${lastName}?`
    );

    if (!confirmed) return;

    try {
      const token = await getToken();

      if (!token) {
        alert('Please sign in first.');
        return;
      }

      const response = await fetch('http://localhost:3001/api/employees', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          departmentName,
          firstName,
          lastName,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        alert(error.message || 'Failed to delete employee.');
        return;
      }

      alert('Employee deleted successfully.');
      window.location.reload();
    } catch (error) {
      console.error('Delete employee error:', error);
      alert('Could not connect to the server.');
    }
  }

  return (
    <section>
      <h2>Employees and Departments</h2>
      <p>Below is a list of employees organized by their department.</p>

      <div id="employee-directory">
        {departments.map((department) => (
          <section key={department.name}>
            <h2>{department.name}</h2>

            <ul>
              {department.employees.map((employee) => (
                <li key={`${employee.firstName}-${employee.lastName}`}>
                  {employee.firstName} {employee.lastName}{' '}
                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(
                        department.name,
                        employee.firstName,
                        employee.lastName
                      )
                    }
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export default EmployeeDirectory;
