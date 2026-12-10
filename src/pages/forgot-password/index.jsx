import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import CustomButton from "../../components/common/custom-button";
import InputComponent from "../../components/common/input-component";
import AuthCard from "../../components/common/AuthCard";
import PathConstants from "../../routes/pathConstants";
import { forgotPassword } from "../../services/auth/auth.service";

const ForgotPasswordPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", key: "", text: "" });

  const handleSendCode = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatusMsg({
        type: "danger",
        key: "auth.enterEmailError",
        text: "",
      });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", key: "", text: "" });

    const response = await forgotPassword({ email: email.trim() });
    setLoading(false);

    if (response.status === 200 || response.status === 201) {
      navigate(PathConstants.VERIFY, {
        state: { email: email.trim(), fromFlow: "reset-password" },
      });
    } else {
      setStatusMsg({
        type: "danger",
        key: "auth.sendCodeError",
        text: response.data?.message || "",
      });
    }
  };

  const alertMessage =
    statusMsg.text || (statusMsg.key ? t(statusMsg.key) : "");

  return (
    <AppTemplate
      pageTitle={t("auth.forgotPageTitle")}
      path={PathConstants.FORGOT_PASSWORD}
    >
      <AuthCard
        icon={<i className="fas fa-envelope-open-text"></i>}
        title={t("auth.enterEmailTitle")}
        description={t("auth.enterEmailDesc")}
        alertMessage={alertMessage}
        alertType={statusMsg.type}
        backLinkText={t("auth.backToLogin")}
        backLinkTo={PathConstants.LOGIN}
      >
        <form onSubmit={handleSendCode}>
          <InputComponent
            name="email"
            fieldLabel={t("auth.emailLabel")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            type="email"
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
                  <span>{t("auth.sending")}</span>
                </>
              ) : (
                t("auth.sendCodeBtn")
              )
            }
          />
        </form>
      </AuthCard>
    </AppTemplate>
  );
};

export default ForgotPasswordPage;