import React from "react";
import { FiBox, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { updateQuantity, removeFromCart } from "../../../store/cart/cartSlice";
import {
  ItemCard,
  IconBox,
  ItemContent,
  TopRow,
  ItemInfo,
  ItemTitle,
  ItemCategory,
  DeleteButton,
  BottomRow,
  QuantityControl,
  QtyBtn,
  QtyValue,
  ItemPrice,
} from "./styles";
import { getProductBgColor } from "../../../helpers/product.helpers";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();

  return (
    <ItemCard>
      <IconBox
        $bgColor={getProductBgColor(
          item.categoryKey || item.category,
          item.color,
        )}
      >
        <FiBox size={28} />
      </IconBox>
      <ItemContent>
        <TopRow>
          <ItemInfo>
            <ItemTitle to={`/products/${item.id}`}>{item.name}</ItemTitle>
            <ItemCategory>{item.category}</ItemCategory>
          </ItemInfo>
          <DeleteButton
            type="button"
            onClick={() => dispatch(removeFromCart(item.id))}
            aria-label={t("cart.removeItem")}
          >
            <FiTrash2 size={15} />
          </DeleteButton>
        </TopRow>

        <BottomRow>
          <QuantityControl>
            <QtyBtn
              type="button"
              onClick={() =>
                dispatch(
                  updateQuantity({
                    productId: item.id,
                    quantity: item.quantity - 1,
                  }),
                )
              }
              disabled={item.quantity <= 1}
            >
              -
            </QtyBtn>
            <QtyValue>{item.quantity}</QtyValue>
            <QtyBtn
              type="button"
              onClick={() =>
                dispatch(
                  updateQuantity({
                    productId: item.id,
                    quantity: item.quantity + 1,
                  }),
                )
              }
            >
              +
            </QtyBtn>
          </QuantityControl>
          <ItemPrice>
            ${(item.price * item.quantity).toLocaleString()}
            <span>{t("common.perMonth")}</span>
          </ItemPrice>
        </BottomRow>
      </ItemContent>
    </ItemCard>
  );
};

export default CartItem;