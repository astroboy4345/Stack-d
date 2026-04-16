import React from 'react';

const NotesForm = ({ data, onChange }) => {
  return (
    <div className="notes-form">
      <h3>Notes Details</h3>

      <input
        type="text"
        placeholder="Notes Title"
        value={data.title}
        onChange={(e) => onChange("title", e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={data.subject}
        onChange={(e) => onChange("subject", e.target.value)}
      />

      <input
        type="text"
        placeholder="Author"
        value={data.author}
        onChange={(e) => onChange("author", e.target.value)}
      />

      <input
        type="text"
        placeholder="Semester"
        value={data.semester}
        onChange={(e) => onChange("semester", e.target.value)}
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

export default NotesForm;