import React from 'react'
import "./Categorybar.css";
const CategoryBar = ({Imgsrc,CategoryName}) => {
  return (
    <div className='CategoryBar'>
     <div className='categoryBar-Img'>
        <img src={Imgsrc} alt="CategoryImg"></img>
     </div>
     <p className='categoryBar-name'>{CategoryName}</p>
    </div>
  )
}

export default CategoryBar