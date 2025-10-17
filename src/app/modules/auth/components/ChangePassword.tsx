import { useState } from "react";
import * as Yup from "yup";
import { Field, FormikProvider, useFormik, Form } from "formik";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { errorMessage, successMessage } from "../../../utlis/common";
// import { sendOtp, verifyOtpAndChangePassword } from "../../../api";
import FieldInputText from "../../../common/FieldInputText";
import SubmitButton from "../../../common/SubmitButton";
import { useCommonMutation } from "../../../hooks/useCommonQueryMutation";

export function ChangePassword() {
  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [otpStage, setOtpStage] = useState(false);
  const [savedPassword, setSavedPassword] = useState("");
  const [email] = useState("admin@yopmail.com");

  const navigate = useNavigate();

    // const sendOtpMutation = useCommonMutation(sendOtp, {
    // onSuccess: () => {
    //   successMessage("OTP sent to your email");
    //   setOtpStage(true);
    // },
    // onError: () => {
    //   errorMessage("Failed to send OTP");
    // },
  // });

  // const verifyOtpMutation = useCommonMutation(
  //   (otp: string) => verifyOtpAndChangePassword({ email, otp, password: savedPassword }),
  //   {
  //     onSuccess: () => {
  //       successMessage("Password changed successfully");
  //       navigate("/auth/login");
  //     },
  //     onError: () => {
  //       errorMessage("Invalid OTP or failed to change password");
  //     },
  //   }
  // );

  const passwordFormik = useFormik({
    initialValues: { password: "", confirmPassword: "" },
    validationSchema: Yup.object({
      password: Yup.string()
        .required("Password is required")
        .min(8, "Password should be at least 8 characters")
        .matches(/[A-Z]/, "One uppercase letter is required")
        .matches(/[a-z]/, "One lowercase letter is required")
        .matches(/[0-9]/, "One number is required")
        .matches(/[@#%!-]/, "One special character is required"),
      confirmPassword: Yup.string()
        .required("Please confirm your password")
        .oneOf([Yup.ref("password")], "Passwords must match"),
    }),
    onSubmit: () => {
      // setSavedPassword(passwordFormik.values.password);
      // sendOtpMutation.mutate(email);
    },
  });

  const otpFormik = useFormik({
    initialValues: { otp: "" },
    validationSchema: Yup.object({
      otp: Yup.string().required("OTP is required").length(6, "OTP must be 6 digits"),
    }),
    onSubmit: () => {
      // verifyOtpMutation.mutate(otpFormik.values.otp);
    },
  });

  return (
    <div className="container py-5">
      {/* <div className="card shadow-sm rounded-4 p-4 " style={{ maxWidth: 800 }}>
        <h3 className="text-center mb-4">Change Password</h3>

        {!otpStage ? (
          <FormikProvider value={passwordFormik}>
            <Form onSubmit={passwordFormik.handleSubmit}>
              <div className="mb-3 position-relative">
                <Field
                  name="password"
                  label="Password"
                  type={showPassword ? "password" : "text"}
                  component={FieldInputText}
                  placeholder="Enter new password"
                />
                <span
                  className="position-absolute top-50 end-0 translate-middle-y pe-3"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={showPassword ? "bi bi-eye-slash-fill" : "bi bi-eye-fill"} />
                </span>
              </div>

              <div className="mb-3 position-relative">
                <Field
                  name="confirmPassword"
                  label="Confirm Password"
                  type={showConfirmPassword ? "password" : "text"}
                  component={FieldInputText}
                  placeholder="Confirm new password"
                />
                <span
                  className="position-absolute top-50 end-0 translate-middle-y pe-3"
                  style={{ cursor: "pointer" }}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <i className={showConfirmPassword ? "bi bi-eye-slash-fill" : "bi bi-eye-fill"} />
                </span>
              </div>


              <SubmitButton
                title="Send OTP"
                loading={passwordFormik.isSubmitting || sendOtpMutation.status === "pending"}
              />

            </Form>
          </FormikProvider>
        ) : (
          <FormikProvider value={otpFormik}>
            <Form onSubmit={otpFormik.handleSubmit}>
              <div className="mb-3">
                <Field
                  name="otp"
                  label="OTP"
                  type="text"
                  component={FieldInputText}
                  placeholder="Enter the 6-digit OTP"
                />
              </div>
              <SubmitButton
                title="Verify OTP & Change Password"
                loading={otpFormik.isSubmitting || verifyOtpMutation.status === "pending"}
              />
            </Form>
          </FormikProvider>
        )}
      </div> */}
    </div>
  );
}
