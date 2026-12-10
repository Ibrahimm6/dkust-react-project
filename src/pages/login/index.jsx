import React, { useState, useMemo } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { getLoginSchema } from "../../validations";
import InputComponent from "../../components/common/input-component";
import CustomButton from "../../components/common/custom-button";
import AppTemplate from "../../components/app-template";
import AuthCard from "../../components/common/AuthCard";
import PathConstants from "../../routes/pathConstants";
import { useAuth } from "../../context/auth/useAuth";
import { LoginFormStyles } from "./styles";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState({
    hasError: false,
    message: "",
  });
  const { login } = useAuth();

  const from = location.state?.from || PathConstants.HOME;
  const validationSchema = useMemo(() => getLoginSchema(t), [t]);

  const formik = useFormik({
    initialValues: { email: "", password: "", rememberMe: false },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setErrorState({ hasError: false, message: "" });

      const response = await login({
        email: values.email,
        password: values.password,
      });

      setLoading(false);

      if (response.status === 200 || response.status === 201) {
        navigate(from, { replace: true });
      } else if (response?.data?.requiresEmailVerification) {
        navigate(PathConstants.VERIFY, { state: { email: values.email } });
      } else {
        setErrorState({
          hasError: true,
          message: response.data?.message || "",
        });
      }
    },
  });

  const alertMessage = errorState.hasError
    ? errorState.message || t("auth.loginError")
    : "";

  return (
    <AppTemplate pageTitle={t("nav.login")} path={PathConstants.LOGIN}>
      <AuthCard
        title={t("auth.welcomeBack")}
        description={t("auth.loginSubtitle")}
        alertMessage={alertMessage}
        showSocial
        footerText={t("auth.noAccount")}
        footerLinkText={t("auth.signUp")}
        footerLinkTo={PathConstants.REGISTER}
      >
        <LoginFormStyles onSubmit={formik.handleSubmit}>
          <InputComponent
            name="email"
            fieldLabel={t("auth.emailLabel")}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="you@example.com"
            type="email"
            error={formik.errors.email}
            touched={formik.touched.email}
          />

          <div className="forgot-row">
            <Link to={PathConstants.FORGOT_PASSWORD}>
              {t("auth.forgotPassword")}
            </Link>
          </div>

          <InputComponent
            name="password"
            fieldLabel={t("auth.passwordLabel")}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder={t("auth.passwordPlaceholder")}
            type="password"
            error={formik.errors.password}
            touched={formik.touched.password}
          />

          <div className="remember-row">
            <input
              type="checkbox"
              name="rememberMe"
              id="rememberMe"
              checked={formik.values.rememberMe}
              onChange={formik.handleChange}
            />
            <label htmlFor="rememberMe">{t("auth.rememberMe")}</label>
          </div>

          <CustomButton
            type="submit"
            disabled={loading}
            bgColor="#00a651"
            title={
              loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  <span>{t("auth.signingIn")}</span>
                </>
              ) : (
                t("auth.signInBtn")
              )
            }
          />
        </LoginFormStyles>
      </AuthCard>
    </AppTemplate>
  );
};

export default LoginPage;