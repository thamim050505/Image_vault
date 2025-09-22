import React, { useState } from 'react'


const Header = ({ setQuery }) => {
  const [innerSearch,setInnerSearch] = useState("")

  const handleSearch = () => {
    setQuery(innerSearch)
    
  }
  return (
    <>
      <div className="header">
        <div className="header_logo">
          <img src="logo1.png" alt="" width={'40px'}/>
        </div>
        <div className="search" >
          <input type="text" placeholder='search for images' onChange={(e) => setInnerSearch(e.target.value)} />
          <img src="./search.png" alt="" width={'25px'} className='searchIcon ' onClick={()=>handleSearch()}/>
        </div>
        <div className="name">
           <h2 >Image Vault</h2>
        </div>
      </div>
    </>
  )
}

export default Header