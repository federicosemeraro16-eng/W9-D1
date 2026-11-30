import './Button.css';

const Button = ({ text }) => {
  return (
    <div className='button-container'>
      <button className='button-component'>{text}</button>
    </div>
  )

}



export default Button