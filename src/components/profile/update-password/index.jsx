import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { updatePassword } from "../../../services/auth/auth.service";
import { UpdatePasswordWrapper } from "./styles";

const UpdatePassword = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (form.next.length < 8) {
      return setMessage({
        error: true,
        key: "profile.passwordMin",
      });
    }
    if (form.next !== form.confirm) {
      return setMessage({ error: true, key: "profile.passwordMismatch" });
    }
    if (form.next === form.current) {
      return setMessage({
        error: true,
        key: "profile.passwordSame",
      });
    }

    setSaving(true);
    const res = await updatePassword({
      currentPassword: form.current,
      newPassword: form.next,
    });
    setSaving(false);

    if ([200, 201, 204].includes(res?.status)) {
      setMessage({
        error: false,
        key: "profile.passwordSuccess",
        text: res?.data?.message || "",
      });
      setForm({ current: "", next: "", confirm: "" });
    } else {
      const serverMsg =
        res?.data?.message || res?.data?.error || `Status ${res?.status}`;
      setMessage({
        error: true,
        key: "profile.passwordError",
        serverMsg,
      });
    }
  };

  const renderedMessage = message
    ? message.serverMsg
      ? `${t(message.key)}: ${message.serverMsg}`
      : message.text || t(message.key)
    : "";

  return (
    <UpdatePasswordWrapper $error={message?.error}>
      <h3>{t("profile.passwordTitle")}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          name="current"
          placeholder={t("profile.currentPassword")}
          value={form.current}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="next"
          placeholder={t("profile.newPassword")}
          value={form.next}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirm"
          placeholder={t("profile.confirmNewPassword")}
          value={form.confirm}
          onChange={handleChange}
          required
        />
        {renderedMessage && <p className="form-message">{renderedMessage}</p>}
        <button type="submit" disabled={saving}>
          {saving ? t("common.saving") : t("profile.updatePasswordBtn")}
        </button>
      </form>
    </UpdatePasswordWrapper>
  );
};

export default UpdatePassword;