import './Button.css';

const Button = ({ className,text }) => {
  return (
    <div className='button-container'>
      <button className={className}>{text}</button>
    </div>
  )

}



export default Button