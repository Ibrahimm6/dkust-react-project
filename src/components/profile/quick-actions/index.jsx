import React from "react";
import {
  FiShoppingCart,
  FiHeart,
  FiPackage,
  FiHelpCircle,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import PathConstants from "../../../routes/pathConstants";
import {
  SectionCard,
  CardHeader,
  CardTitle,
  QuickActionsGrid,
  QuickActionButton,
} from "./styles";

const ACTIONS = [
  {
    id: 1,
    labelKey: "profile.viewCart",
    path: PathConstants.CART,
    icon: <FiShoppingCart size={18} />,
  },
  {
    id: 2,
    labelKey: "nav.favorites",
    path: PathConstants.WISHLIST,
    icon: <FiHeart size={18} />,
  },
  {
    id: 3,
    labelKey: "common.browseProducts",
    path: PathConstants.PRODUCTS,
    icon: <FiPackage size={18} />,
  },
  {
    id: 4,
    labelKey: "profile.takeQuiz",
    path: PathConstants.QUIZ,
    icon: <FiHelpCircle size={18} />,
  },
];

const QuickActions = () => {
  const { t } = useTranslation();

  return (
    <SectionCard>
      <CardHeader>
        <CardTitle>{t("profile.quickActionsTitle")}</CardTitle>
      </CardHeader>
      <QuickActionsGrid>
        {ACTIONS.map((action) => (
          <QuickActionButton key={action.id} to={action.path}>
            {action.icon}
            <span>{t(action.labelKey)}</span>
          </QuickActionButton>
        ))}
      </QuickActionsGrid>
    </SectionCard>
  );
};

export default QuickActions;