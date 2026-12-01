import React, { useContext } from 'react'
import { ThemeContext } from './ThemeProvider'

const Footer = () => {
    const {theme} = useContext(ThemeContext)
  return (
    <div style={
        {
            backgroundColor:theme == 'light' ? '#e4e4e4' : '#000',
            color:theme == "light" ? "#181818" :"#ffdbdb"
        }
    }
    className='footer'
    >Footer</div>
  )
}

export default Footer