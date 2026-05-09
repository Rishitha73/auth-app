// Write your JS code here
import {Component} from 'react'
import {Link} from 'react-router-dom'

import './index.css'

class Header extends Component {
  render() {
    return (
      <>
        <div className="container">
          <img
            className="website-logo"
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            alt="website logo"
          />

          <ul className="links-container">
            <li>
              <Link className="link-item" to="/home">
                Home
              </Link>
            </li>

            <li>
              <Link className="link-item" to="/products">
                Products
              </Link>
            </li>

            <li>
              <Link className="link-item" to="/cart">
                Cart
              </Link>
            </li>

            <li>
              <Link className="logout" to="/login">
                Logout
              </Link>
            </li>
          </ul>
        </div>

        <ul className="mobile-nav">
          <li>
            <Link to="/home">
              <img
                className="mobile-icon"
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-icon.png"
                alt="nav home"
              />
            </Link>
          </li>

          <li>
            <Link to="/products">
              <img
                className="mobile-icon"
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-products-icon.png"
                alt="nav products"
              />
            </Link>
          </li>

          <li>
            <Link to="/cart">
              <img
                className="mobile-icon"
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-icon.png"
                alt="nav cart"
              />
            </Link>
          </li>
          <li>
            <Link className="icon-button" to="/login">
              <img
                className="mobile-icon"
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
                alt="nav logout"
              />
            </Link>
          </li>
        </ul>
      </>
    )
  }
}

export default Header
