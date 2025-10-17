import { useFormik, FormikProvider, Field } from "formik";
import * as Yup from "yup";
// import { useNavigate } from "react-router-dom";
import FieldInputText from "../../../common/FieldInputText";
import SubmitButton from "../../../common/SubmitButton";

const validationSchema = Yup.object({
  name: Yup.string().required("Name required"),
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password required"),
});

const initialValues = { name: "", email: "", password: "" };

export function Register() {
  // const registerMutation = useRegister();
  // const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values:any) => {
      // registerMutation.mutate(values, {
      //   onSuccess: () => navigate("/dashboard"),
      // });
    },
  });

  return (
    <FormikProvider value={formik}>
      <form className="form w-50 m-auto" onSubmit={formik.handleSubmit} noValidate>
        <div className="text-center mb-11">
          <h1 className="text-dark fw-bolder mb-3">Create Account</h1>
          <div className="text-gray-500 fw-semibold fs-6">
            Register to access content
          </div>
        </div>

        <div className="fv-row mb-8">
          <Field
            name="name"
            label="Name"
            type="text"
            component={FieldInputText}
            placeholder="Name"
          />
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
            title="Register"
            type="submit"
            // loading={registerMutation.isPending}
          />
        </div>
      </form>
    </FormikProvider>
  );
}
