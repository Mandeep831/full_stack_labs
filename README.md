# Lab 5.2 – Role-Based Authorization

## Feature Overview

For Lab 5.2, I implemented role-based authorization for employee deletion in the Pixell River Financial application. This feature allows only users with the administrator role to delete employee records.

The backend checks the authenticated user's Clerk public metadata before allowing deletion. Admin users can delete employees, while regular users receive a `403 Forbidden` response with the message `Admin access required`. Unauthenticated users receive a `401 Unauthorized` response.

## How It Works

1. A user signs in through Clerk.
2. The frontend obtains the user's Clerk session token.
3. The token is sent with the DELETE request.
4. The backend checks the user's authentication and role.
5. If the role is `admin`, the deletion is allowed.
6. If the role is not `admin`, the backend rejects the request.

## Clerk Role Setup

Admin user:

    {
      "role": "admin"
    }

Regular user:

    {
      "role": "user"
    }

## Testing

I tested the feature using different user roles.

- Admin users can successfully delete employees.
- Regular users cannot delete employees and receive the error message `Admin access required`.

This confirms that role-based authorization is working correctly.

## Lab Reflection

### 1. What change did I intend to make?

My intended change for this lab was to implement role-based authorization for employee deletion. I wanted to make the application more secure by allowing only administrators to delete employee records. Before implementing this feature, the application did not properly check whether the authenticated user had administrator permissions. This change adds an authorization check to the backend and separates regular user permissions from administrative permissions.

### 2. What tools did I use?

I used TypeScript, Express, Clerk authentication, and the existing employee API in the Pixell River Financial project. I created authorization middleware to check the authenticated user's Clerk public metadata. I also updated the employee DELETE route and connected the frontend request to the Clerk session token. I used VS Code, the browser, and the application interface to implement and test the feature.

### 3. How does this change affect the user experience?

This feature improves the user experience by protecting employee records from unauthorized deletion. Administrators can delete employees when necessary, while regular users are prevented from performing restricted actions. If a regular user attempts to delete an employee, the application displays the message `Admin access required`. This provides clear feedback and helps protect important employee information.

### 4. How did this lab affect my understanding?

This lab helped me understand the difference between authentication and authorization. Authentication identifies who the user is, while authorization determines what the user is allowed to do. I learned that hiding a button in the frontend is not enough to protect an application feature. The backend must also verify permissions before performing sensitive operations. I also learned how middleware can be used to organize authorization logic.
