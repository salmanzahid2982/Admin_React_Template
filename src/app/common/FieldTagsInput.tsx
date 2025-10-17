import React from "react";
import { Form } from "react-bootstrap";

const FieldTagsInput = ({ field, form, label, required, ...props }: any) => {
  const error = form?.errors?.[field?.name];
  const touch = form?.touched?.[field?.name];

  return (
    <Form.Group className="mb-3" controlId={`control-${field.name}`}>
      {label && (
        <Form.Label className="form-label fs-6 fw-bolder text-dark">
          {label}
          {required && <span style={{ color: "#ff8080" }}> *</span>}
        </Form.Label>
      )}

      {/* Placeholder input instead of tags */}
      <Form.Control
        type="text"
        value={field.value}
        onChange={(e) => form.setFieldValue(field.name, e.target.value)}
        placeholder="Enter values"
        {...props}
      />

      {touch && error && (
        <Form.Text className="text-danger" style={{ marginTop: "5px", fontSize: "13px" }}>
          {error}
        </Form.Text>
      )}
    </Form.Group>
  );
};

export default FieldTagsInput;
