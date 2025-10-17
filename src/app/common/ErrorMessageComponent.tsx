import { ErrorMessage } from "formik";
import React from "react";

const ErrorMessageComponent = ({ name }:any) => (
  <div className="text-danger">
    <ErrorMessage name={name} />
  </div>
);

export default ErrorMessageComponent;
