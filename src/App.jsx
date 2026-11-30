import './App.css';
import Button from './components/Button';
import Image from './components/Image';
import reactLogo from './assets/react.svg';
import webDevLogo from './assets/webDev.webp';

function App() {


  return (
    <>
      <Button className={'button-component'} text={'Io sono un button'} />
      <Image src={reactLogo} alt='logo react' />
      <Image src={webDevLogo} alt='logo-web-dev'/>
      <Button className={'button-component'} text={'sono un nuovo button sto altrove'} /> 


    </>
  )
}

export default App
