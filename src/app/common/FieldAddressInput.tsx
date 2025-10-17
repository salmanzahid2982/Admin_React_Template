import React from 'react';
import { Field } from 'formik';
import { Form } from "react-bootstrap";
import { Autocomplete } from '@react-google-maps/api';

const FieldAddressInput = ({ field, form, label, placeholder, required, handleLoad, handlePlaceChanged, ...props }: any) => {
    const error = form?.errors?.[field?.name];
    const touch = form?.touched?.[field?.name];

    return (
        <Form.Group className="mb-3" controlId={`control-${field.name}`}>
      {/* Label */}
      {label && (
        <Form.Label className="form-label fs-6 fw-bolder text-dark">
          {label}
          {required && <span style={{ color: "#ff8080" }}> *</span>}
        </Form.Label>
      )}

      {/* Autocomplete Input */}
      <Autocomplete onLoad={handleLoad} onPlaceChanged={handlePlaceChanged}>
        <Form.Control
          {...field}
          type="text"
          name={field.name}
          placeholder={placeholder || "Search for a place"}
          className="commonInput form-control"
          value={field.value}
          onChange={(e) => form.setFieldValue(field.name, e.target.value)}
          isInvalid={!!(touch && error)} // Bootstrap invalid styling
          {...props}
        />
      </Autocomplete>

      {/* Error Message */}
      {touch && error && (
        <Form.Text
          className="text-danger"
          style={{ marginTop: "5px", fontSize: "13px" }}
        >
          {error}
        </Form.Text>
      )}
    </Form.Group>
    );
};

export default FieldAddressInput;
