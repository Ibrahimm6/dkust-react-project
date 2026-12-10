import React from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";
import CartItem from "../../components/cart/cart-item";
import OrderSummary from "../../components/cart/order-summary";
import EmptyCart from "../../components/cart/empty-cart";
import { CartSkeleton } from "../../components/common/skeleton";
import {
  selectCartItems,
  selectCartCount,
  selectCartLoading,
} from "../../store/cart/cartSelectors";

import {
  PageWrapper,
  HeroSection,
  HeroTitle,
  HeroSubtitle,
  ContentContainer,
  CartGrid,
  ItemsColumn,
  ItemsList,
  ContinueShoppingLink,
} from "./styles";

const CartPage = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const cart = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);
  const loading = useSelector(selectCartLoading);

  const getSubtitleText = () => {
    if (cartCount === 0) return t("cart.emptySubtitle");
    if (cartCount === 1) return t("cart.singleSubtitle");
    return t("cart.multiSubtitle", { count: cartCount });
  };

  return (
    <AppTemplate pageTitle={t("cart.pageTitle")} path={PathConstants.CART}>
      <PageWrapper>
        <HeroSection>
          <HeroTitle>{t("cart.heroTitle")}</HeroTitle>
          <HeroSubtitle>{getSubtitleText()}</HeroSubtitle>
        </HeroSection>

        <ContentContainer>
          {loading ? (
            <CartSkeleton />
          ) : cart.length > 0 ? (
            <CartGrid>
              <ItemsColumn>
                <ItemsList>
                  {cart.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </ItemsList>
                <ContinueShoppingLink to={PathConstants.PRODUCTS}>
                  {isRtl ? (
                    <FiArrowRight size={14} />
                  ) : (
                    <FiArrowLeft size={14} />
                  )}
                  <span>{t("cart.continueShopping")}</span>
                </ContinueShoppingLink>
              </ItemsColumn>

              <OrderSummary />
            </CartGrid>
          ) : (
            <EmptyCart />
          )}
        </ContentContainer>
      </PageWrapper>
    </AppTemplate>
  );
};

export default CartPage;