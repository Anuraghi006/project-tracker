import { Container } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-auto">
      <Container className="text-center small">
        © {new Date().getFullYear()} Freelancer Project Tracker
      </Container>
    </footer>
  )
}

export default Footer