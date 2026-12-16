import { getTranslations } from "next-intl/server"

import ProductListComponent, {
  productListContent,
} from "@/components/ProductList"

import { productLists } from "@/data/product-lists"

import limitless from "@/public/images/dapps/limitless.png"
import polymarket from "@/public/images/dapps/polymarket.png"

const PredictionMarketLists = async () => {
  const t = await getTranslations("component-prediction-market-products")

  const content = productListContent(
    t,
    productLists["component-prediction-market-products"].all,
    { limitless, polymarket }
  )

  return <ProductListComponent content={content} />
}

export default PredictionMarketLists
