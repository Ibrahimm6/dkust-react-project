import React, { useState, useMemo, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  PageWrapper,
  HeroSection,
  HeroTitle,
  HeroSubtitle,
  ContentContainer,
  FilterSection,
  FilterContainer,
  CategoriesWrapper,
  CategoryButton,
  ControlsWrapper,
  SortSelect,
  ViewToggle,
  IconButton,
  ResultsText,
  ProductsGrid,
  ProductsList,
} from "./styles";
import AppTemplate from "../../components/app-template";
import PathConstants from "../../routes/pathConstants";
import ProductCardProvider from "../../components/common/ProductCardProvider";
import {
  ProductCardSkeleton,
  ProductListSkeleton,
} from "../../components/common/skeleton";
import { getProducts } from "../../services/products/products.service";
import { mapProductData } from "../../helpers/product.helpers";

const CATEGORIES = [
  { key: "All", labelKey: "products.catAll" },
  { key: "Software", labelKey: "products.catSoftware" },
  { key: "AI", labelKey: "products.catAI" },
  { key: "Hardware", labelKey: "products.catHardware" },
  { key: "Robotics", labelKey: "products.catRobotics" },
  { key: "Security", labelKey: "products.catSecurity" },
];

const ProductsPage = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";

  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const response = await getProducts();

      if (response.status === 200 && Array.isArray(response.data)) {
        const mappedData = response.data.map((p) => mapProductData(p, lang));
        setData(mappedData);
      } else {
        setData([]);
      }
      setLoading(false);
    };

    getData();
  }, [lang]);

  const filteredProducts = useMemo(() => {
    const filtered = data.filter(
      (product) =>
        selectedCategory === "All" ||
        (product.categoryKey || product.category).toLowerCase() ===
          selectedCategory.toLowerCase(),
    );

    if (sortOption === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      return [...filtered].sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [selectedCategory, sortOption, data]);

  return (
    <AppTemplate
      pageTitle={t("nav.products")}
      path={PathConstants.PRODUCTS}
    >
      <PageWrapper>
        <HeroSection>
          <HeroTitle>{t("products.heroTitle")}</HeroTitle>
          <HeroSubtitle>{t("products.heroSubtitle")}</HeroSubtitle>
        </HeroSection>

        <FilterSection>
          <FilterContainer className="container">
            <CategoriesWrapper>
              {CATEGORIES.map((category) => (
                <CategoryButton
                  key={category.key}
                  $isActive={selectedCategory === category.key}
                  onClick={() => setSelectedCategory(category.key)}
                >
                  {t(category.labelKey)}
                </CategoryButton>
              ))}
            </CategoriesWrapper>

            <ControlsWrapper>
              <SortSelect
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="default">{t("products.sortDefault")}</option>
                <option value="price-asc">{t("products.sortPriceAsc")}</option>
                <option value="price-desc">
                  {t("products.sortPriceDesc")}
                </option>
                <option value="rating">{t("products.sortRating")}</option>
              </SortSelect>

              <ViewToggle>
                <IconButton
                  $isActive={viewMode === "grid"}
                  onClick={() => setViewMode("grid")}
                >
                  <i className="fas fa-th-large"></i>
                </IconButton>
                <IconButton
                  $isActive={viewMode === "list"}
                  onClick={() => setViewMode("list")}
                >
                  <i className="fas fa-list-ul"></i>
                </IconButton>
              </ViewToggle>
            </ControlsWrapper>
          </FilterContainer>
        </FilterSection>

        <ContentContainer className="container">
          {!loading && (
            <ResultsText>
              {t("products.foundCount", { count: filteredProducts.length })}
            </ResultsText>
          )}

          {loading ? (
            viewMode === "grid" ? (
              <ProductsGrid>
                {Array.from({ length: 6 }).map((_, idx) => (
                  <ProductCardSkeleton key={idx} />
                ))}
              </ProductsGrid>
            ) : (
              <ProductsList>
                {Array.from({ length: 4 }).map((_, idx) => (
                  <ProductListSkeleton key={idx} />
                ))}
              </ProductsList>
            )
          ) : filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#888" }}>
              {t("products.empty")}
            </div>
          ) : viewMode === "grid" ? (
            <ProductsGrid>
              {filteredProducts.map((product) => (
                <ProductCardProvider
                  key={product.id}
                  $variant="normal-grid"
                  product={product}
                />
              ))}
            </ProductsGrid>
          ) : (
            <ProductsList>
              {filteredProducts.map((product) => (
                <ProductCardProvider
                  key={product.id}
                  $variant="normal-list"
                  product={product}
                />
              ))}
            </ProductsList>
          )}
        </ContentContainer>
      </PageWrapper>
    </AppTemplate>
  );
};

export default ProductsPage;