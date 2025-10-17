import { useFormik, FormikProvider, Field } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../../../hooks/auth/useAuth";
import FieldInputText from "../../../common/FieldInputText";
import SubmitButton from "../../../common/SubmitButton";
import { toast } from "react-toastify";
import { errorMessage, successMessage } from "../../../utlis/common";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password required"),
});

const initialValues = { email: "", password: "" };

export function Login() {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      loginMutation.mutate(
        { email: values.email, password: values.password },
        {
          onSuccess: (data) => {
            localStorage.setItem("token", data.accessToken);
            successMessage("Login successful");
            navigate("/dashboard");
          },
          onError: (error: any) => {
            const message =
              error?.response?.errors?.[0]?.message || error.message || "Login failed";
            errorMessage(message)
          },
        }
      );
    },
  });

  return (
    <FormikProvider value={formik}>
      <form
        className="form w-50 m-auto"
        onSubmit={formik.handleSubmit}
        noValidate
      >
        <div className="text-center mb-11">
          <h1 className="text-dark fw-bolder mb-3">Sign In</h1>
          <div className="text-gray-500 fw-semibold fs-6">
            Sign in to manage your content
          </div>
        </div>

        <div className="fv-row mb-8">
          <Field
            name="email"
            label="Email"
            type="email"
            component={FieldInputText}
            placeholder="Email"
          />
        </div>

        <div className="fv-row mb-3">
          <Field
            name="password"
            label="Password"
            type="password"
            component={FieldInputText}
            placeholder="Password"
          />
        </div>

        <div className="d-grid mb-10">
          <SubmitButton
            title={loginMutation.isPending ? "Logging in..." : "Login"}
            type="submit"
            loading={loginMutation.isPending}
            disabled={loginMutation.isPending}
          />
        </div>
      </form>
    </FormikProvider>
  );
}
