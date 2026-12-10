import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Button, Container, Card, Form } from 'react-bootstrap'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { addProjectAPI } from '../services/apiService'

function AddProject() {
  const navigate = useNavigate()

  const token = sessionStorage.getItem('userToken')

  const [projectDetails, setProjectDetails] = useState({})

  const handleAddProject = async (e) => {
    e.preventDefault()

    try {
      const response = await addProjectAPI(projectDetails)
      console.log(response)
      navigate('/view')
    } catch (err) {
      console.log('Error adding project', err)
      if (err.response?.status === 401) {
        sessionStorage.removeItem('userToken')
        sessionStorage.removeItem('user')
        navigate('/login')
      }
    }
  }

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Header />

      <Container className="py-4 flex-grow-1">
        <Link to="/view" className="d-inline-block mb-3">
          <Button variant="outline-secondary" size="sm">Back</Button>
        </Link>

        <Card className="p-4 mx-auto" style={{ maxWidth: '500px' }}>
          <h2 className="mb-3">Add Project</h2>

          <Form onSubmit={handleAddProject}>
            <Form.Group className="mb-3" controlId="projectname">
              <Form.Label>Project Name</Form.Label>
              <Form.Control
                type="text"
                name="projectname"
                value={projectDetails.projectname || ''}
                onChange={(e) => {
                  setProjectDetails({ ...projectDetails, projectname: e.target.value })
                }}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="programminglanguage">
              <Form.Label>Programming Language</Form.Label>
              <Form.Control
                type="text"
                name="programminglanguage"
                value={projectDetails.programminglanguage || ''}
                onChange={(e) => {
                  setProjectDetails({ ...projectDetails, programminglanguage: e.target.value })
                }}
                required
              />
            </Form.Group>

            <Button type="submit" variant="primary">
              Save Project
            </Button>
          </Form>
        </Card>
      </Container>

      <Footer />
    </div>
  )
}

export default AddProject