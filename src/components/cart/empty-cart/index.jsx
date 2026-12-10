import React from "react";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import PathConstants from "../../../routes/pathConstants";
import { EmptyWrapper, EmptyIcon, EmptyText, BrowseBtn } from "./styles";

const EmptyCart = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <EmptyWrapper>
      <EmptyIcon>
        <FiShoppingCart />
      </EmptyIcon>
      <EmptyText>{t("cart.emptySubtitle")}</EmptyText>
      <BrowseBtn type="button" onClick={() => navigate(PathConstants.PRODUCTS)}>
        {t("common.browseProducts")}
      </BrowseBtn>
    </EmptyWrapper>
  );
};

export default EmptyCart;