import React from 'react'
import './navbarBanner.css'
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const NavbarBanner = () => {
  const options = [
    { "name": "Fresh" },
    { "name": "MiniTV" },
    { "name": "Vender" },
    { "name": "Más vendidos" },
    { "name": "Ofertas de hoy" },
    { "name": "Celulares" },
    { "name": "Electronicos" },
    { "name": "Prime" },
    { "name": "Moda" },
    { "name": "Hogar y cocina" }
  ]
  return (
    <div className="navbarBanner">
      <div className="navbarBannerOptionsLeft">

        <div className="optionsNavbarBanner">
          <MenuIcon sx={{ fontSize: "24px" }} />
          <div className="allOptionsNavbarBanner">Todos</div>
        </div>

        {
          options.map((item, ind) => {
            return (
              <Link to={'/products'} className="optionsNavbarBanner" key={ind}>
                <div className="allOptionsNavbarBanner">{item.name}</div>
              </Link>
            )
          })
        }

      </div>
      <div className="navbarBannerRightSide">
        <strong className='navbarBannerDeliver'>Envíos gratis a Perú</strong>
      </div>
    </div>
  )
}

export default NavbarBanner