import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Flora</strong> — discover plants, care tips, and growing guides.
      </p>
      <p className="footer__copy">© {new Date().getFullYear()} Flora. Built with React.</p>
    </footer>
  )
}
