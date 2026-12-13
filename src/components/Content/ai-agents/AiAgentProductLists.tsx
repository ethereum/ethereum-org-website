import { getTranslations } from "next-intl/server"

import { Strong } from "@/components/IntlStringElements"
import ProductListComponent, {
  productListContent,
} from "@/components/ProductList"

import { productLists } from "@/data/product-lists"

import aiagenttoolkit from "@/public/images/ai-agents/aiagenttoolkit.png"
import aixbt from "@/public/images/ai-agents/aixbt.png"
import bankr from "@/public/images/ai-agents/bankr.png"
import botto from "@/public/images/ai-agents/botto.png"
import clanker from "@/public/images/ai-agents/clanker.png"
import cookiefun from "@/public/images/ai-agents/cookiefun.png"
import heyanon from "@/public/images/ai-agents/heyanon.png"
import luna from "@/public/images/ai-agents/luna.png"

const AiAgentProductLists = async ({ list }: { list: string }) => {
  const t = await getTranslations("component-ai-agent-products")

  const content = productListContent(
    t,
    productLists["component-ai-agent-products"][
      list as keyof (typeof productLists)["component-ai-agent-products"]
    ],
    { aiagenttoolkit, aixbt, bankr, botto, clanker, cookiefun, heyanon, luna },
    { strong: Strong }
  )

  return <ProductListComponent content={content} />
}

export default AiAgentProductLists
