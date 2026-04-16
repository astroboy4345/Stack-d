import React, { useState } from 'react'
import './ProductDetails.css'
import BooksForm from '../BooksForm/BooksForm'
import ElectronicsForm from '../ElectronicsForm/ElectronicsForm'
import NotesForm from '../NotesForm/NotesForm'
import AccessoriesForm from '../Accessories/Accessories'
import OthersForm from '../OthersForm/OthersForms'

const ProductDetails = () => {

  const [step, setStep] = useState(1)
  const [category, setCategory] = useState("")

  const [formData, setFormData] = useState({
    title: "",
    campus: "no",
    collegeCity: "",
    collegeState: "",
    country: "",
    agree: false,
    category: "",
    books: { title:"", author:"", edition:"", isbn:"", price:"", quantity:"",condition:"", image: [] },
    electronics: { product:"", brand:"", model:"", warranty:"", price:"",quantity:"", condition:"", image: [] },
    notes: { title:"", subject:"", author:"", semester:"", price:"",quantity:"", condition:"", image: [] },
    accessories: { accessory:"", brand:"", description:"", price:"", quantity:"",condition:"", image: [] },
    others: { itemName:"", description:"", price:"", quantity:"",condition:"", image: [] }
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    if (name === "campus" && value === "no") {
      setFormData(prev => ({
        ...prev,
        campus: "no",
        college: "",
        collegeCity: "",
        collegeState: "",
        country: ""
      }))
      return
    }

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleCategoryChange = (e) => {
    setCategory(e.target.value)

    setFormData(prev => ({
      ...prev,
      category: e.target.value
    }))
  }

  const handleSubFormChange = (cat, field, value) => {
    setFormData(prev => ({
      ...prev,
      [cat]: {
        ...prev[cat],
        [field]: value
      }
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const fd = new FormData()

      fd.append("title", formData.title)
      fd.append("campus", formData.campus)
      fd.append("collegeCity", formData.collegeCity)
      fd.append("collegeState", formData.collegeState)
      fd.append("country", formData.country)
      fd.append("agree", formData.agree)
      fd.append("category", formData.category)

      const cat = formData.category

      Object.entries(formData[cat]).forEach(([key, value]) => {
        if (key === "image" && value.length > 0) {
          value.forEach((img) => {
            fd.append("image", img)
          })
        } else {
          fd.append(`${cat}.${key}`, value)
        }
      })

      const res = await fetch(
        "http://localhost:3000/api/products/sell",
        {
          method: "POST",
          body: fd
        }
      )

      const data = await res.json()
      console.log(data)

      alert("Product uploaded successfully!")

    } catch (err) {
      console.error(err)
      alert("Upload failed")
    }
  }

  const renderSubForm = () => {
    switch (category) {
      case "books":
        return <BooksForm data={formData.books} onChange={(f,v)=>handleSubFormChange("books",f,v)} />
      case "electronics":
        return <ElectronicsForm data={formData.electronics} onChange={(f,v)=>handleSubFormChange("electronics",f,v)} />
      case "notes":
        return <NotesForm data={formData.notes} onChange={(f,v)=>handleSubFormChange("notes",f,v)} />
      case "accessories":
        return <AccessoriesForm data={formData.accessories} onChange={(f,v)=>handleSubFormChange("accessories",f,v)} />
      case "others":
        return <OthersForm data={formData.others} onChange={(f,v)=>handleSubFormChange("others",f,v)} />
      default:
        return null
    }
  }

  return (
    <div className='p_details'>
      <div className="form-pd">
        <h2>Enter Product Details</h2>

        {step === 1 && (
          <form onSubmit={(e)=>{e.preventDefault(); setStep(2)}}>

            <input
              type="text"
              name="title"
              placeholder="Product Title"
              value={formData.title}
              onChange={handleChange}
            />

            <div className="campus">
              <span>Are you a college student?</span>

              <label>
                <input
                  type="radio"
                  name="campus"
                  value="yes"
                  checked={formData.campus==="yes"}
                  onChange={handleChange}
                /> Yes
              </label>

              <label>
                <input
                  type="radio"
                  name="campus"
                  value="no"
                  checked={formData.campus==="no"}
                  onChange={handleChange}
                /> No
              </label>
            </div>

            <input
              type="text"
              name="collegeCity"
              placeholder="City"
              value={formData.collegeCity}
              onChange={handleChange}
            />

            <input
              type="text"
              name="collegeState"
              placeholder="State"
              value={formData.collegeState}
              onChange={handleChange}
            />

            <input
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
            />

            <label>
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
              />
              Terms & Conditions
            </label>

            <select value={category} onChange={handleCategoryChange}>
              <option value="">-- Select Category --</option>
              <option value="books">Books</option>
              <option value="electronics">Electronics</option>
              <option value="notes">Notes</option>
              <option value="accessories">Accessories</option>
              <option value="others">Others</option>
            </select>

            {category && <button>Next</button>}
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit}>
            {renderSubForm()}
            <button type="submit">Submit</button>
          </form>
        )}

      </div>
    </div>
  )
}

export default ProductDetails