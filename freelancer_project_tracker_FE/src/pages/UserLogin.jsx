import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Container, Card, Form } from 'react-bootstrap'
import { loginAPI } from '../services/apiService'

function UserLogin() {
  const navigate = useNavigate()

  const [userDetails, setUserDetails] = useState({})

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const response = await loginAPI(userDetails)
      console.log(response)

      sessionStorage.setItem('userToken', response.data.token)
      sessionStorage.setItem('user', JSON.stringify(response.data.user))

      navigate('/view')
    } catch (err) {
      console.log('Error logging in', err)
    }
  }

  return (
    <Container className="py-5">
      <Card className="p-4 mx-auto" style={{ maxWidth: '450px' }}>
        <h2 className="mb-3">Login</h2>

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={userDetails.email || ''}
              onChange={(e) => {
                setUserDetails({ ...userDetails, email: e.target.value })
              }}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={userDetails.password || ''}
              onChange={(e) => {
                setUserDetails({ ...userDetails, password: e.target.value })
              }}
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            Login
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          No account yet? <Link to="/register">Register</Link>
        </p>
      </Card>
    </Container>
  )
}

export default UserLogin