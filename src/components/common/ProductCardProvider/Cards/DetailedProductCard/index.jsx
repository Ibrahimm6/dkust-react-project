import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import CustomButton from "../../../custom-button";
import { DetailedCardWrapper, MobileProductBar } from "./styles";
import PathConstants from "../../../../../routes/pathConstants";
import { getProductBgColor } from "../../../../../helpers/product.helpers";
import { addToCart } from "../../../../../store/cart/cartSlice";

function DetailedProductCard({ product }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigate(PathConstants.CART);
  };

  const defaultFeatures = [
    t("products.defaultFeature1"),
    t("products.defaultFeature2"),
    t("products.defaultFeature3"),
    t("products.defaultFeature4"),
  ];

  const featuresToRender =
    Array.isArray(product.features) && product.features.length > 0
      ? product.features
      : defaultFeatures;

  return (
    <>
      <DetailedCardWrapper
        className="container"
        $bgColor={getProductBgColor(
          product.categoryKey || product.category,
          product.color,
        )}
      >
        <div className="image-area">
          <i className="fas fa-cube product-icon"></i>
          {product.badge && <span className="badge-pill">{product.badge}</span>}
        </div>
        <div className="info-area">
          <span className="category-tag">{product.category}</span>
          <h1 className="product-title">{product.name}</h1>
          <div className="rating-box">
            <div className="stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <span>
              {product.rating} ({product.reviewsCount} {t("common.reviews")})
            </span>
          </div>
          <p className="description">{product.description}</p>
          <ul className="features-list">
            {featuresToRender.map((feature, idx) => (
              <li key={idx}>
                <i className="far fa-check-circle"></i>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <div className="price-box">
            ${product.price} <span>{t("common.perMonth")}</span>
          </div>
          <div className="quantity-control">
            <span className="qty-label">{t("common.qty")}</span>
            <div className="controls">
              <button
                type="button"
                onClick={handleDecrease}
                disabled={quantity === 1}
              >
                -
              </button>
              <div className="qty-value">{quantity}</div>
              <button type="button" onClick={handleIncrease}>
                +
              </button>
            </div>
          </div>
          <div className="action-buttons">
            <CustomButton
              title={
                <>
                  <i className="fas fa-shopping-cart"></i>{" "}
                  {t("common.addToCart")}
                </>
              }
              onClickFunction={handleAddToCart}
              bgColor="#00a651"
            />
            <CustomButton
              title={t("common.buyNow")}
              onClickFunction={handleBuyNow}
            />
          </div>
        </div>
      </DetailedCardWrapper>

      <MobileProductBar>
        <div className="mobile-price">
          <strong>${(product.price * quantity).toLocaleString()}</strong>
          <span>{t("common.perMonth")}</span>
        </div>
        <button
          type="button"
          className="mobile-add-btn"
          onClick={handleAddToCart}
        >
          <i className="fas fa-shopping-cart"></i>
          <span>{t("common.addToCart")}</span>
        </button>
      </MobileProductBar>
    </>
  );
}

export default DetailedProductCard;