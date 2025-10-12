import  './LogoComponent.css'
import img from '../../assets/favicon.svg'

export default function LogoComponent() {
  return (
    <div className="header-logo-text">
      <img src={img} className='icon-log'/>
      <h1 className="sharp-insights rubik-distressed-regular">
        Sharp Insights
      </h1>
    </div>
  )
}