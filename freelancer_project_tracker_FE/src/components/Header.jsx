import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

function Header() {
  const navigate = useNavigate()
  // Reading the location makes Header re-render on every page change,
  // so the logged-in state updates after login and logout.
  const location = useLocation()

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <Navbar bg="dark" variant="dark" expand="md">
      <Container>
        <Navbar.Brand as={Link} to="/">Project Tracker</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />

        <Navbar.Collapse id="main-nav">
          {token && (
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/view" active={location.pathname === '/view'}>
                My Projects
              </Nav.Link>
              <Nav.Link as={Link} to="/add" active={location.pathname === '/add'}>
                Add Project
              </Nav.Link>
            </Nav>
          )}

          <Nav className="ms-auto align-items-md-center">
            {token ? (
              <>
                {user && <Navbar.Text className="me-3">{user.username}</Navbar.Text>}
                <Button variant="outline-light" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header