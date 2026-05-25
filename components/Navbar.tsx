import React from 'react'
import { Box } from 'lucide-react'
const Navbar = () => {
  const handleAuthClick = () => {}
  return (
    <header className='navbar'>
      <nav className='inner'>
        <div className='left'>
          <div className='brand'>
            <span>Roomify</span>{' '}
            {/* Corregido: Ahora la etiqueta span abre y cierra correctamente */}
          </div>

          <ul className='links'>
            {/* Corregido: En HTML, los elementos dentro de un <ul> deben ser <li> */}
            <li>
              <a href='#'>Product</a>
            </li>
            <li>
              <a href='#'>Pricing</a>
            </li>
            <li>
              <a href='#'>Community</a>
            </li>
            <li>
              <a href='#'>Enterprise</a>
            </li>
          </ul>
        </div>

        <div className='actions'>
          <button onClick={handleAuthClick} className='login'>
            Log In
          </button>

          <a href='#upload' className='cta'>
            Get Started
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
