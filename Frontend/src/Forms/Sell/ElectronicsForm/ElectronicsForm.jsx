import React from 'react';

const ElectronicsForm = ({ data, onChange }) => {
  return (
    <div className="electronics-form">
      <h3>Electronics Details</h3>

      <select
        value={data.product}
        onChange={(e) => onChange("product", e.target.value)}
      >
        <option value="">-- Select Product --</option>
        <option value="laptop">Laptop</option>
        <option value="mobile">Mobile</option>
        <option value="tablet">Tablet</option>
        <option value="headphones">Headphones</option>
        <option value="smartwatch">Smartwatch</option>
      </select>

      <input
        type="text"
        placeholder="Brand"
        value={data.brand}
        onChange={(e) => onChange("brand", e.target.value)}
      />

      <input
        type="text"
        placeholder="Model"
        value={data.model}
        onChange={(e) => onChange("model", e.target.value)}
      />

      <input
        type="text"
        placeholder="Warranty"
        value={data.warranty}
        onChange={(e) => onChange("warranty", e.target.value)}
      />

      <input
        type="text"
        placeholder="Price"
        value={data.price}
        onChange={(e) => onChange("price", e.target.value)}
      />

      <input
        type="text"
        placeholder="Quantity"
        value={data.quantity}
        onChange={(e) => onChange("quantity", e.target.value)}
      />

      <select
        value={data.condition}
        onChange={(e) => onChange("condition", e.target.value)}
      >
        <option value="">-- Select Condition --</option>
        <option value="excellent">Excellent</option>
        <option value="good">Good</option>
        <option value="normal">Normal</option>
        <option value="poor">Poor</option>
      </select>

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e) =>
          onChange("image", Array.from(e.target.files))
        }
      />

      <div>
        {data.image &&
          data.image.map((img, index) => (
            <img
              key={index}
              src={URL.createObjectURL(img)}
              alt="preview"
              width="120"
              style={{ margin: "10px" }}
            />
          ))}
      </div>
    </div>
  );
};

export default ElectronicsForm;