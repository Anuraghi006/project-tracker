import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Container, Card, Form } from 'react-bootstrap'
import { registerAPI } from '../services/apiService'

function UserRegister() {
  const navigate = useNavigate()

  const [userDetails, setUserDetails] = useState({})

  const handleRegister = async (e) => {
    e.preventDefault()

    try {
      const response = await registerAPI(userDetails)
      console.log(response)
      navigate('/login')
    } catch (err) {
      console.log('Error registering user', err)
    }
  }

  return (
    <Container className="py-5">
      <Card className="p-4 mx-auto" style={{ maxWidth: '450px' }}>
        <h2 className="mb-3">Register</h2>

        <Form onSubmit={handleRegister}>
          <Form.Group className="mb-3" controlId="username">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="username"
              value={userDetails.username || ''}
              onChange={(e) => {
                setUserDetails({ ...userDetails, username: e.target.value })
              }}
              required
            />
          </Form.Group>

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

          <Form.Group className="mb-3" controlId="phone">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={userDetails.phone || ''}
              onChange={(e) => {
                setUserDetails({ ...userDetails, phone: e.target.value })
              }}
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100">
            Register
          </Button>
        </Form>

        <p className="mt-3 mb-0 text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </Card>
    </Container>
  )
}

export default UserRegister