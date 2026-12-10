import React from 'react'
import { Link } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'

function Home() {
  return (
    <Container className="py-5 text-center">
      <h1 className="mb-3">Freelancer Project Tracker</h1>
      <p className="mb-4">
        Keep track of all your freelance projects in one place.
      </p>
      <Button as={Link} to="/register" variant="primary" size="lg">
        Get Started
      </Button>
    </Container>
  )
}

export default Home