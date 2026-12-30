import { useState } from "react";

const EMPTY_PRODUCT = { title: "", price: "", quantity: "" };

export default function ProductForm({ initialValues = EMPTY_PRODUCT, submitLabel, onSubmit, disabled }) {
  const [values, setValues] = useState(initialValues);
  const [validationError, setValidationError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = values.title.trim();
    const price = Number(values.price);
    const quantity = Number(values.quantity);
    if (!title) {
      setValidationError("Title is required.");
      return;
    }
    if (String(values.price).trim() === "" || !Number.isFinite(price) || price < 0) {
      setValidationError("Price must be zero or greater.");
      return;
    }
    if (String(values.quantity).trim() === "" || !Number.isInteger(quantity) || quantity < 0) {
      setValidationError("Quantity must be a whole number zero or greater.");
      return;
    }
    setValidationError("");
    onSubmit({
      title,
      price,
      quantity,
    });
  };

  return (
      <form onSubmit={handleSubmit} noValidate>
      {validationError && <div className="alert alert-danger mt-3" role="alert">{validationError}</div>}
      <div className="mb-3 mt-5">
        <label htmlFor="title" className="form-label">Title</label>
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          type="text"
          className="form-control"
          id="title"
          aria-describedby="titleHelp"
          required
          maxLength={120}
        />
        <div id="titleHelp" className="form-text">Input the product title here.</div>
      </div>
      <div className="mb-3">
        <div className="row">
          <div className="col-6">
            <label htmlFor="price" className="form-label">Price</label>
            <input
              name="price"
              value={values.price}
              onChange={handleChange}
              type="number"
              className="form-control"
              id="price"
              required
              min="0"
              step="0.01"
            />
          </div>
          <div className="col-6">
            <label htmlFor="quantity" className="form-label">Quantity</label>
            <input
              name="quantity"
              value={values.quantity}
              onChange={handleChange}
              type="number"
              className="form-control"
              id="quantity"
              required
              min="0"
              step="1"
            />
          </div>
        </div>
      </div>
      <button type="submit" className="btn btn-primary" disabled={disabled}>
        {submitLabel}
      </button>
    </form>
  );
}
