import React from "react";
import { FiBox, FiClock } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import PathConstants from "../../../routes/pathConstants";
import {
  SectionCard,
  CardHeader,
  CardTitle,
  OrdersList,
  EmptyOrders,
  OrderCard,
  OrderLeft,
  OrderLogoBox,
  OrderDetails,
  OrderTitle,
  OrderDate,
  OrderRight,
  OrderPrice,
  OrderStatusBadge,
  BrowseMoreButton,
} from "./styles";

const OrderHistory = ({ orders = [] }) => {
  const { t } = useTranslation();

  return (
    <SectionCard>
      <CardHeader>
        <CardTitle>{t("profile.ordersTitle")}</CardTitle>
      </CardHeader>
      {orders.length > 0 ? (
        <OrdersList>
          {orders.map((order) => (
            <OrderCard key={order.id}>
              <OrderLeft>
                <OrderLogoBox>
                  <FiBox size={18} />
                </OrderLogoBox>
                <OrderDetails>
                  <OrderTitle>{order.name}</OrderTitle>
                  <OrderDate>
                    <FiClock size={12} />
                    <span>{order.date}</span>
                  </OrderDate>
                </OrderDetails>
              </OrderLeft>
              <OrderRight>
                <OrderPrice>${Number(order.price).toLocaleString()}</OrderPrice>
                <OrderStatusBadge $isActive={order.isActive}>
                  {order.status}
                </OrderStatusBadge>
              </OrderRight>
            </OrderCard>
          ))}
        </OrdersList>
      ) : (
        <EmptyOrders>{t("profile.emptyOrders")}</EmptyOrders>
      )}
      <BrowseMoreButton to={PathConstants.PRODUCTS}>
        {t("profile.browseMore")}
      </BrowseMoreButton>
    </SectionCard>
  );
};

export default OrderHistory;