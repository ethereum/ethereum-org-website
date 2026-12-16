import { getTranslations } from "next-intl/server"

import ProductListComponent, {
  productListContent,
} from "@/components/ProductList"

import { productLists } from "@/data/product-lists"

import eigenLayer from "@/public/images/use-cases/eigen-layer-logo.png"
import symbiotic from "@/public/images/use-cases/symbiotic-logo.png"

export const RestakingList = async () => {
  const t = await getTranslations("component-restaking-products")

  const content = productListContent(
    t,
    productLists["component-restaking-products"].all,
    { eigenlayer: eigenLayer, symbiotic }
  )

  return <ProductListComponent content={content} />
}
