import { NavLink } from 'react-router-dom'
import { Show, SignInButton, UserButton } from '@clerk/react'

function Nav() {
  return (
    <nav>
      <NavLink to="/employees">Employees</NavLink>
      {' | '}
      <NavLink to="/organization">Organization</NavLink>
      {' | '}

      <Show when="signed-out">
        <SignInButton>
          <button>Sign In</button>
        </SignInButton>
      </Show>

      <Show when="signed-in">
        <UserButton />
      </Show>
    </nav>
  )
}

export default Nav
