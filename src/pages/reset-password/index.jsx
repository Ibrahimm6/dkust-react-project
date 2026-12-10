import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import CustomButton from "../../components/common/custom-button";
import InputComponent from "../../components/common/input-component";
import AuthCard from "../../components/common/AuthCard";
import PathConstants from "../../routes/pathConstants";
import { resetPassword } from "../../services/auth/auth.service";
import { getResetPasswordSchema } from "../../validations";

const ResetPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", key: "", text: "" });
  const [isReset, setIsReset] = useState(false);

  const email = location.state?.email || "";
  const code = location.state?.code || "";

  const validationSchema = useMemo(() => getResetPasswordSchema(t), [t]);

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setStatusMsg({ type: "", key: "", text: "" });

      const response = await resetPassword({
        email,
        code,
        newPassword: values.newPassword,
      });

      setLoading(false);

      if (response.status === 200 || response.status === 201) {
        setIsReset(true);
      } else {
        setStatusMsg({
          type: "danger",
          key: "auth.resetError",
          text: response.data?.message || "",
        });
      }
    },
  });

  const alertMessage = !isReset
    ? statusMsg.text || (statusMsg.key ? t(statusMsg.key) : "")
    : "";

  return (
    <AppTemplate
      pageTitle={t("auth.resetPageTitle")}
      path={PathConstants.RESET_PASSWORD}
    >
      <AuthCard
        icon={isReset ? <i className="fas fa-check"></i> : null}
        title={
          isReset ? t("auth.resetSuccessTitle") : t("auth.resetNewTitle")
        }
        description={
          isReset ? t("auth.resetSuccessDesc") : t("auth.resetNewDesc")
        }
        alertMessage={alertMessage}
        alertType={statusMsg.type}
        backLinkText={t("auth.backToLogin")}
        backLinkTo={PathConstants.LOGIN}
      >
        {isReset ? (
          <CustomButton
            title={t("auth.goToLogin")}
            onClickFunction={() => navigate(PathConstants.LOGIN)}
            bgColor="#00a651"
          />
        ) : (
          <form onSubmit={formik.handleSubmit}>
            <InputComponent
              name="newPassword"
              fieldLabel={t("auth.newPasswordLabel")}
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder={t("auth.minChars")}
              type="password"
              error={formik.errors.newPassword}
              touched={formik.touched.newPassword}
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
                    <span>{t("auth.resetting")}</span>
                  </>
                ) : (
                  t("auth.resetBtn")
                )
              }
            />
          </form>
        )}
      </AuthCard>
    </AppTemplate>
  );
};

export default ResetPasswordPage;