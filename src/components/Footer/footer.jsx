import React from 'react'
import './footer.css'
import commerceLogo from '../../Assets/logo3.png'
const Footer = () => {
  return (
    <div className='footer'>
        <div className="footerContent">
          <div className="footerCont1">
            <div className="contentFooterTitle">Conócenos</div>
            <div className="contentFooterSubTitlediv">
                <div className="contentFooterSubTitleCont">Sobre Nosotros</div>
                <div className="contentFooterSubTitleCont">Objetivos</div>
                <div className="contentFooterSubTitleCont">Noticias</div>
                <div className="contentFooterSubTitleCont">Fundacion</div>
            </div>
          </div>

          <div className="footerCont1">
            <div className="contentFooterTitle">Nuestras Redes</div>
            <div className="contentFooterSubTitlediv">
                <div className="contentFooterSubTitleCont">LinkedIn</div>
                <div className="contentFooterSubTitleCont">Instagram</div>
                <div className="contentFooterSubTitleCont">X</div>
                <div className="contentFooterSubTitleCont">Facebook</div>
            </div>
          </div>

          <div className="footerCont1">
            <div className="contentFooterTitle">Gana Dinero con Nosotros</div>
            <div className="contentFooterSubTitlediv">
                <div className="contentFooterSubTitleCont">Vende en E-COMMERCE</div>
                <div className="contentFooterSubTitleCont">Conviertete en afiliado</div>
                <div className="contentFooterSubTitleCont">Trabajo de repartidor</div>
                <div className="contentFooterSubTitleCont">Ventas Globales</div>
            </div>
          </div>


        </div>
        <div className="commerceImg">
            <img className='commerceImgFooter' src={commerceLogo} alt="footerImg" />
        </div>
    </div>
  )
}

export default Footer