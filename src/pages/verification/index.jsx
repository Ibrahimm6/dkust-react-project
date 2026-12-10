import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import CustomButton from "../../components/common/custom-button";
import AuthCard from "../../components/common/AuthCard";
import PathConstants from "../../routes/pathConstants";
import {
  verifyEmailCode,
  resendVerificationCode,
} from "../../services/auth/auth.service";
import { VerificationContentStyles } from "./styles";

const VerificationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [statusMsg, setStatusMsg] = useState({ type: "", key: "" });
  const [isVerified, setIsVerified] = useState(false);
  const fromFlow = location.state?.fromFlow || "register";

  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value.slice(-1);
    setOtp(updatedOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pastedData) return;

    const updatedOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      updatedOtp[i] = pastedData[i] || "";
    }
    setOtp(updatedOtp);
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join("");

    if (!email) {
      setStatusMsg({ type: "danger", key: "auth.enterEmailError" });
      return;
    }
    if (code.length < 6) {
      setStatusMsg({ type: "danger", key: "auth.enterCodeError" });
      return;
    }

    setLoading(true);
    setStatusMsg({ type: "", key: "" });

    const response = await verifyEmailCode({ email, code });
    setLoading(false);

    if (response.status === 200 || response.status === 201) {
      if (fromFlow === "reset-password") {
        navigate(PathConstants.RESET_PASSWORD, {
          state: { email, code },
        });
      } else {
        setIsVerified(true);
      }
    } else {
      setStatusMsg({ type: "danger", key: "auth.invalidCodeError" });
    }
  };

  const handleResend = async () => {
    if (!email) {
      setStatusMsg({ type: "danger", key: "auth.enterEmailFirstError" });
      return;
    }

    setResendLoading(true);
    setStatusMsg({ type: "", key: "" });

    const response = await resendVerificationCode({ email });
    setResendLoading(false);

    if (response.status === 200 || response.status === 201) {
      setTimer(60);
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      setStatusMsg({ type: "success", key: "auth.resendSuccess" });
    } else {
      setStatusMsg({ type: "danger", key: "auth.resendError" });
    }
  };

  const alertMessage = !isVerified && statusMsg.key ? t(statusMsg.key) : "";

  return (
    <AppTemplate
      pageTitle={t("auth.verifyPageTitle")}
      path={PathConstants.VERIFY}
    >
      <AuthCard
        centered
        icon={
          <i
            className={`fas ${
              isVerified ? "fa-check" : "fa-envelope-open-text"
            }`}
          ></i>
        }
        title={
          isVerified
            ? t("auth.emailVerifiedTitle")
            : t("auth.verifyEmailTitle")
        }
        description={
          isVerified ? (
            t("auth.emailVerifiedDesc")
          ) : (
            <>
              {t("auth.verifyCodeDesc")}
              {location.state?.email && <strong>{location.state.email}</strong>}
            </>
          )
        }
        alertMessage={alertMessage}
        alertType={statusMsg.type}
        backLinkText={
          fromFlow === "reset-password"
            ? t("auth.backToLogin")
            : t("auth.backToRegister")
        }
        backLinkTo={
          fromFlow === "reset-password"
            ? PathConstants.LOGIN
            : PathConstants.REGISTER
        }
      >
        {isVerified ? (
          <CustomButton
            title={t("auth.goToLogin")}
            onClickFunction={() => navigate(PathConstants.LOGIN)}
            bgColor="#00a651"
          />
        ) : (
          <VerificationContentStyles>
            <form onSubmit={handleVerify}>
              {!location.state?.email && (
                <div className="email-fallback">
                  <label htmlFor="verify-email">{t("auth.emailLabel")}</label>
                  <input
                    id="verify-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="otp-inputs" dir="ltr" onPaste={handlePaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                  />
                ))}
              </div>

              <CustomButton
                type="submit"
                disabled={loading || otp.join("").length < 6}
                bgColor="#00a651"
                title={
                  loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      <span>{t("auth.verifying")}</span>
                    </>
                  ) : (
                    t("auth.verifyBtn")
                  )
                }
              />
            </form>

            <div className="resend-section">
              {t("auth.didntReceive")}
              <button
                type="button"
                onClick={handleResend}
                disabled={timer > 0 || resendLoading}
              >
                {resendLoading
                  ? t("auth.sending")
                  : timer > 0
                    ? t("auth.resendIn", { seconds: timer })
                    : t("auth.resendCode")}
              </button>
            </div>
          </VerificationContentStyles>
        )}
      </AuthCard>
    </AppTemplate>
  );
};

export default VerificationPage;