import * as Yup from "yup";

export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
  rememberMe: Yup.boolean(),
});

export const registerSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm password is required"),
  agreeTerms: Yup.boolean().oneOf(
    [true],
    "You must accept the terms and conditions",
  ),
});

export const registerProfileSchema = Yup.object().shape({
  phone: Yup.string()
    .trim()
    .matches(/^[+\d\s()-]{7,20}$/, {
      message: "Invalid phone number",
      excludeEmptyString: true,
    }),
  location: Yup.string().trim().max(100, "Location must be at most 100 characters"),
  bio: Yup.string().trim().max(300, "Bio must be at most 300 characters"),
});

export const resetPasswordSchema = Yup.object().shape({
  newPassword: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("New password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
    .required("Confirm password is required"),
});

export const contactSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Message is required"),
});

export const getContactSchema = (t) =>
  Yup.object().shape({
    name: Yup.string().required(t("validation.nameRequired")),
    email: Yup.string()
      .email(t("validation.emailInvalid"))
      .required(t("validation.emailRequired")),
    subject: Yup.string().required(t("validation.subjectRequired")),
    message: Yup.string().required(t("validation.messageRequired")),
  });

export const getLoginSchema = (t) =>
  Yup.object().shape({
    email: Yup.string()
      .email(t("validation.emailInvalid"))
      .required(t("validation.emailRequired")),
    password: Yup.string().required(t("validation.passwordRequired")),
    rememberMe: Yup.boolean(),
  });

  export const getRegisterSchema = (t) =>
  Yup.object().shape({
    firstName: Yup.string().required(t("validation.firstNameRequired")),
    lastName: Yup.string().required(t("validation.lastNameRequired")),
    email: Yup.string()
      .email(t("validation.emailInvalid"))
      .required(t("validation.emailRequired")),
    password: Yup.string()
      .min(6, t("validation.passwordMin6"))
      .required(t("validation.passwordRequired")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], t("validation.passwordsMustMatch"))
      .required(t("validation.confirmPasswordRequired")),
    agreeTerms: Yup.boolean().oneOf([true], t("validation.acceptTerms")),
  });

export const getRegisterProfileSchema = (t) =>
  Yup.object().shape({
    phone: Yup.string()
      .trim()
      .matches(/^[+\d\s()-]{7,20}$/, {
        message: t("validation.invalidPhone"),
        excludeEmptyString: true,
      }),
    location: Yup.string().trim().max(100, t("validation.locationMax")),
    bio: Yup.string().trim().max(300, t("validation.bioMax")),
  });

export const getResetPasswordSchema = (t) =>
  Yup.object().shape({
    newPassword: Yup.string()
      .min(6, t("validation.passwordMin6"))
      .required(t("validation.newPasswordRequired")),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword"), null], t("validation.passwordsMustMatch"))
      .required(t("validation.confirmPasswordRequired")),
  });