import { useContext } from 'react';
import './LoaderComponent.css';
import AppContext from '../../contexts/app-context/AppContext';
import LogoComponent from '../logo-component/LogoComponent';

export default function LoaderComponent() {
  const { loading } = useContext(AppContext);
  const classLoading = loading.state ? ' ' : 'hidden ';

  return (
    <div className={`container-loader fixed inset-0 flex items-center justify-center ${classLoading} `}>
      <div className="block">
        <LogoComponent />
        <br />
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12"></div>
        <p className='text-center mt-5'>{loading.text}</p>
      </div>
    </div>
  )
}