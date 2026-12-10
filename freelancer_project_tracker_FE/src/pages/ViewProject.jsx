import React, { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Button, Container, Table } from 'react-bootstrap'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { viewProjectsAPI } from '../services/apiService'

function ViewProject() {
  const navigate = useNavigate()

  const token = sessionStorage.getItem('userToken')

  const [projects, setProjects] = useState([])

  const fetchProjects = async () => {
    try {
      const response = await viewProjectsAPI()
      console.log(response)
      setProjects(response.data)
    } catch (err) {
      console.log('Error fetching projects', err)
      if (err.response?.status === 401) {
        sessionStorage.removeItem('userToken')
        sessionStorage.removeItem('user')
        navigate('/login')
      }
    }
  }

  useEffect(() => {
    if (token) {
      fetchProjects()
    }
  }, [])

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Header />

      <Container className="py-4 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">My Projects</h2>
          <Button as={Link} to="/add" variant="primary">
            Add Project
          </Button>
        </div>

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Project Name</th>
              <th>Programming Language</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => (
              <tr key={project._id}>
                <td>{index + 1}</td>
                <td>{project.projectname}</td>
                <td>{project.programminglanguage}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>

      <Footer />
    </div>
  )
}

export default ViewProject