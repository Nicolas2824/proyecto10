import React from 'react'
import './navbarBelt.css'
import commerceLogo from '../../../Assets/logo3.png'
import peru from '../../../Assets/peru.png'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
const NavbarBelt = () => {
  const cartItems = useSelector((state) => state.cart.items);
  return (
    <div className='navbarBelt'>
      <div className="leftNavBelt">
          <Link to={'/'} className="leftNavBeltLogo">
            <img className='commerceLogoNavbar' src={commerceLogo} alt="Logo" />
            <span className='navbar_inLogo'></span>
          </Link>
          <div className="navbarBeltLocation">
              <div className="navbarBeltLocationImg">
                <LocationOnOutlinedIcon className='navbarBeltLocationImgIcon' sx={{fontSize: "22px"}} />
              </div>
              <div className="navbarBeltLocationPlace">
                <div className="navbarBeltLocationTop">Enviar a </div>
                <div className="navbarBeltLocationBottom">Perú</div>
              </div>

          </div>
      </div>
      <div className="navbarBeltSearchBox">
          <div className="navbarBeltSearchDiv">
              <div className="navbarBeltSearchBoxAll">
                <div className="navbarBeltSearchBoxAllText">Todos</div>
                <ArrowDropDownOutlinedIcon sx={{fontSize:"20px"}} />
              </div>

              <input type="text" className='navbarBeltInputSearchBox' placeholder='Buscar en E-Commerce' />

              <div className="searchIconNavbarBelt">
                <SearchIcon sx={{fontSize:"26px"}} className='searchIconNavbarBeltIcon' />
              </div>
              
          </div>
      </div>
      <div className="rightSideNavbarBelt">
          <div className="peruFlagCode">
            <img src={peru} className='peruFlag' alt="peru_flag" />
            <div className="peruCodeNavbarBelt">ES 
            <ArrowDropDownOutlinedIcon sx={{fontSize:16,marginTop:1,marginLeft:0.4}} 
            className='peruCodeNavbarBeltDrp'/></div>
          </div>

          <div className="helloSignInNavbarBelt">
            <div className="helloTopNavbarBelt">Hola, Usuario</div>
            <div className="peruCodeNavbarBelt">Cuenta y Listas</div>

          </div>

          <div className="helloSignInNavbarBelt">
            <div className="helloTopNavbarBelt">Devoluciones</div>
            <div className="peruCodeNavbarBelt">& Pedidos</div>

          </div>
          
          <Link to={"/cart"} className="helloSignInNavbarBelt">
            <span className="cartItemNumberNavbarBelt">{cartItems.length}</span>
              <div className="helloTopNavbarBelt"><ShoppingCartOutlinedIcon/> <span className='cartTitle'>Carro</span></div>

          </Link>


      </div>

    </div>
  )
}

export default NavbarBelt