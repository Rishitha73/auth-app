// Write your JS code here
import {Component} from 'react'
import './index.css'

import Header from '../Header'

class Home extends Component {
  render() {
    return (
      <div>
        <Header />

        <div className="home-container">
          <div className="content-container">
            <h1 className="heading">Clothes That Get YOU Noticed</h1>

            <p className="description">
              Fashion is part of the daily air and it does quite help that it
              changes all the time. Clothes have always been a marker of the era
              and we are in revolution. Your fashions makes you be seen and
              heard that way you are. So, celebrate the season new and exciting
              fashion in your own.
            </p>

            <button className="button" type="button">
              Shop Now
            </button>
          </div>

          <img
            className="home-image"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
            alt="clothes that get you noticed"
          />
        </div>
      </div>
    )
  }
}

export default Home
