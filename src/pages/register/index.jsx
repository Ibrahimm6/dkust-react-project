import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import {
  getRegisterSchema,
  getRegisterProfileSchema,
} from "../../validations";
import InputComponent from "../../components/common/input-component";
import CustomButton from "../../components/common/custom-button";
import AppTemplate from "../../components/app-template";
import AuthCard from "../../components/common/AuthCard";
import PathConstants from "../../routes/pathConstants";
import environment from "../../environment";
import { setLocalStorage } from "../../helpers/local-storage";
import { registerUser } from "../../services/auth/auth.service";
import { RegisterFormStyles } from "./styles";

const STEP_1_FIELDS = [
  "firstName",
  "lastName",
  "email",
  "password",
  "confirmPassword",
  "agreeTerms",
];

const calculateStrength = (password) => {
  let score = 0;
  if (!password) return { score: 0, labelKey: "" };
  if (password.length >= 6) score += 1;
  if (/[A-Z]/.test(password) || /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[\W_]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, labelKey: "auth.weak", color: "#ef4444" };
  if (score === 2) return { score: 2, labelKey: "auth.fair", color: "#f97316" };
  if (score === 3) return { score: 3, labelKey: "auth.good", color: "#eab308" };
  return { score: 4, labelKey: "auth.strong", color: "#22c55e" };
};

const Register = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState({
    hasError: false,
    message: "",
  });

  const validationSchema = useMemo(
    () =>
      step === 1 ? getRegisterSchema(t) : getRegisterProfileSchema(t),
    [step, t],
  );

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
      phone: "",
      location: "",
      bio: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      if (step === 1) {
        await handleNextStep();
        return;
      }

      setLoading(true);
      setErrorState({ hasError: false, message: "" });

      const firstName = values.firstName.trim();
      const lastName = values.lastName.trim();
      const email = values.email.trim();
      const phone = values.phone.trim();
      const location = values.location.trim();
      const bio = values.bio.trim();

      const response = await registerUser({
        firstName,
        lastName,
        email,
        password: values.password,
      });
      setLoading(false);

      if (response.status === 200 || response.status === 201) {
        if (phone || location || bio) {
          setLocalStorage(environment.PENDING_PROFILE_KEY, {
            email: email.toLowerCase(),
            firstName,
            lastName,
            phone,
            location,
            bio,
          });
        }
        navigate(PathConstants.VERIFY, { state: { email } });
      } else {
        setErrorState({
          hasError: true,
          message: response.data?.message || "",
        });
      }
    },
  });

  const handleNextStep = async () => {
    const errors = await formik.validateForm();
    const hasStep1Errors = STEP_1_FIELDS.some((field) =>
      Boolean(errors[field]),
    );

    if (hasStep1Errors) {
      const touchedFields = STEP_1_FIELDS.reduce((acc, field) => {
        acc[field] = true;
        return acc;
      }, {});
      formik.setTouched({ ...formik.touched, ...touchedFields });
      return;
    }

    setErrorState({ hasError: false, message: "" });
    setStep(2);
  };

  const handlePrevStep = () => {
    if (loading) return;
    setErrorState({ hasError: false, message: "" });
    setStep(1);
  };

  const strength = calculateStrength(formik.values.password);
  const alertMessage = errorState.hasError
    ? errorState.message || t("auth.registerError")
    : "";

  return (
    <AppTemplate
      pageTitle={t("auth.createAccount")}
      path={PathConstants.REGISTER}
    >
      <AuthCard
        title={
          step === 1
            ? t("auth.createAccount")
            : t("auth.completeProfileTitle")
        }
        description={
          step === 1
            ? t("auth.registerSubtitle")
            : t("auth.completeProfileSubtitle")
        }
        alertMessage={alertMessage}
        maxWidth="500px"
        showSocial={step === 1}
        footerText={t("auth.haveAccount")}
        footerLinkText={t("nav.login")}
        footerLinkTo={PathConstants.LOGIN}
      >
        <RegisterFormStyles onSubmit={formik.handleSubmit}>
          {step === 1 ? (
            <>
              <div className="name-row">
                <InputComponent
                  name="firstName"
                  fieldLabel={t("auth.firstName")}
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder={t("auth.firstNamePlaceholder")}
                  type="text"
                  error={formik.errors.firstName}
                  touched={formik.touched.firstName}
                />
                <InputComponent
                  name="lastName"
                  fieldLabel={t("auth.lastName")}
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder={t("auth.lastNamePlaceholder")}
                  type="text"
                  error={formik.errors.lastName}
                  touched={formik.touched.lastName}
                />
              </div>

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

              <InputComponent
                name="password"
                fieldLabel={t("auth.passwordLabel")}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder={t("auth.minChars")}
                type="password"
                error={formik.errors.password}
                touched={formik.touched.password}
              />

              <InputComponent
                name="confirmPassword"
                fieldLabel={t("auth.confirmPassword")}
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder={t("auth.repeatPassword")}
                type="password"
                error={formik.errors.confirmPassword}
                touched={formik.touched.confirmPassword}
              />

              {formik.values.password && (
                <>
                  <div className="strength-bar">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className="segment"
                        style={{
                          backgroundColor:
                            strength.score >= level
                              ? strength.color
                              : "#e5e7eb",
                        }}
                      />
                    ))}
                  </div>
                  <div
                    className="strength-label"
                    style={{ color: strength.color }}
                  >
                    {strength.labelKey ? t(strength.labelKey) : ""}
                  </div>
                </>
              )}

              <div className="checkbox-row">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={formik.values.agreeTerms}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                <label htmlFor="agreeTerms">
                  {t("auth.agreePrefix")}{" "}
                  <span className="green-text">{t("auth.terms")}</span>{" "}
                  {t("auth.and")}{" "}
                  <span className="green-text">{t("auth.privacy")}</span>
                </label>
                {formik.touched.agreeTerms && formik.errors.agreeTerms && (
                  <div className="terms-error">{formik.errors.agreeTerms}</div>
                )}
              </div>

              <CustomButton
                type="button"
                onClickFunction={handleNextStep}
                bgColor="#00a651"
                title={t("auth.continueBtn")}
              />
            </>
          ) : (
            <>
              <InputComponent
                name="phone"
                fieldLabel={t("auth.phoneNumber")}
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="+1 234 567 8900"
                type="text"
                error={formik.errors.phone}
                touched={formik.touched.phone}
              />

              <InputComponent
                name="location"
                fieldLabel={t("profile.location")}
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder={t("auth.locationPlaceholder")}
                type="text"
                error={formik.errors.location}
                touched={formik.touched.location}
              />

              <InputComponent
                name="bio"
                fieldLabel={t("profile.bio")}
                value={formik.values.bio}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder={t("auth.bioPlaceholder")}
                type="textarea"
                error={formik.errors.bio}
                touched={formik.touched.bio}
              />

              <div className="step-actions">
                <CustomButton
                  type="button"
                  disabled={loading}
                  onClickFunction={handlePrevStep}
                  title={t("auth.backBtn")}
                />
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
                        <span>{t("auth.creatingAccount")}</span>
                      </>
                    ) : (
                      t("auth.createAccountBtn")
                    )
                  }
                />
              </div>
            </>
          )}

          <div
            className="step-dots"
            role="tablist"
            aria-label={t("auth.stepsAria")}
          >
            <button
              type="button"
              className={`dot ${step === 1 ? "active" : ""}`}
              onClick={handlePrevStep}
              disabled={loading}
              aria-label={t("auth.step1Aria")}
              aria-current={step === 1 ? "step" : undefined}
            />
            <button
              type="button"
              className={`dot ${step === 2 ? "active" : ""}`}
              onClick={() => step === 1 && handleNextStep()}
              disabled={loading}
              aria-label={t("auth.step2Aria")}
              aria-current={step === 2 ? "step" : undefined}
            />
          </div>
        </RegisterFormStyles>
      </AuthCard>
    </AppTemplate>
  );
};

export default Register;