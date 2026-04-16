import React from 'react';

const OthersForm = ({ data, onChange }) => {
  return (
    <div className="others-form">
      <h3>Other Item Details</h3>

      <input
        type="text"
        placeholder="Item Name"
        value={data.itemName}
        onChange={(e) => onChange("itemName", e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={data.description}
        onChange={(e) => onChange("description", e.target.value)}
      />

      <input
        type="text"
        placeholder="Price"
        value={data.price}
        onChange={(e) => onChange("price", e.target.value)}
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

export default OthersForm;