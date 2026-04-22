const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {year} Vanshika Batra. All rights reserved.</p>
        <p>Built with React & Vite.</p>
      </div>
    </footer>
  )
}

export default Footer
