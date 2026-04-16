import React, { useState } from 'react'
import './Accessories.css'

const AccessoriesForm = ({ data, onChange, handleSubmit }) => {

  return (
    <div className='accessoriesform'>
      <div className="accessories-form">
        <form onSubmit={handleSubmit}>
          <h2>Student Accessories Details</h2>

          {/* Dropdown for Accessory Name */}
          <div className="drop-down-accessory">
            <select 
              name='accessory' 
              value={data.accessory} 
              onChange={(e)=>{onChange("accessory" , e.target.value)}}
            >
              <option value="">-- Select Accessory --</option>
              <option value="bag">Bag</option>
              <option value="calculator">Calculator</option>
              <option value="labcoat">Lab Coat</option>
              <option value="stationery">Stationery Kit</option>
              <option value="bottle">Water Bottle</option>
              <option value="sports">Sports Gear</option>
              <option value="others">Others</option>
            </select>
          </div>

          <input 
            type='text' 
            name='brand' 
            placeholder='Brand (if any)'
            value={data.brand}
            onChange={(e)=>{onChange("brand",e.target.value)}}
          />

          <input 
            type='text' 
            name='description' 
            placeholder='Short Description'
            value={data.description}
            onChange={(e)=>{onChange("description",e.target.value)}}
          />

          <input 
            type='text' 
            name='price' 
            placeholder='Price'
            value={data.price}
            onChange={(e)=>{onChange("price",e.target.value)}}
          />

          <input
             type='text'
             name='quantity'
             placeholder='quantity'
             value={data.quantity}
             onChange={(e)=>{onChange("quantity",e.target.value)}}
          />

          <div className="drop-down-condition">
            <select 
              name='condition' 
              value={data.condition} 
              onChange={(e)=>{onChange("condition",e.target.value)}}
            >
              <option value="">-- Select Condition --</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="normal">Normal</option>
              <option value="poor">Poor</option>
            </select>
          </div>

          <div className="image-upload">
            <input 
              type="file" 
              accept="image/*" 
              multiple
              onChange={(e)=>{onChange("image",e.target.files)}} 
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default AccessoriesForm