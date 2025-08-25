import React from 'react'
import myImage from '../assets/Edozzier img.png'

const Navbar = () => {
    return (
        <>
            <nav style={{ backgroundColor: 'lightblue', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 200px' }}>
                <img src={myImage} alt="" />
                <ul style={{ display: 'flex', gap: '20px' }}>
                    <li style={{ color: 'white', listStyle: 'none' }}>Home</li>
                    <li style={{ color: 'white', listStyle: 'none' }}>About</li>
                    <li style={{ color: 'white', listStyle: 'none' }}>Contact</li>
                </ul>
            </nav>

            {/* <nav style={{backgroundColor:'rebeccapurple',display:'flex',justifyContent: 'space-between'}}>
                <img src={myImage} alt="" />
                <li style={{color:'red',listStyle:'none'}}>About</li>
                <li>Home</li>
                <li>contact</li>
            </nav> */}
        </>
    )
}

export default Navbar
