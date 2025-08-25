import React from 'react'

const header = () => {
  return (
     <header>
        <div className="container nav">
          <a href="#" className="brand">MZ<i>.</i></a>
          <nav className="menu" aria-label="Primary">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="hire" href="#contact">Hire Me</a>
          <button className="burger" aria-label="Open menu">☰</button>
        </div>
      </header>
  )
}

export default header
     