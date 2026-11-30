import { Component } from 'react';
import './Image.css';
import Button from './Button';

class Image extends Component {
  render() {
    return (
      <div className='img-container'>
        <img src={this.props.src} alt={this.props.alt} />
        <Button className={'button-img'} text={'Sono un button collegato alle immagini'}/>
      </div>
    )
  }
}

export default Image