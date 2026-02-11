import React from 'react'

const DarkMode = () => {

    const [theme,setTheme] =useState('light')
    return(
        <div className='dark_mode'>
            <input
            className='dark_mode_input'
            type='checkbox'
            id='darkmode-toggle'
            checked={theme === 'dark'} 
             />
        </div>
    )
}