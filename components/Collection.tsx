import { Grid2x2, Plus, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { collections, products } from "@/lib/data/data";
import { Card, CardContent } from "./ui/card";
import BadgeCard from "./ui/custom/BadgeCard";

export default function Collection() {
  return (
    <section
      id="collection"
      className="container max-w-7xl w-full mx-auto space-y-12 px-6 xl:px-0 py-12"
    >
      {/* Collection categories */}
      <div className="space-y-6">
        <h1 className="text-5xl font-medium">Our Collection</h1>

        <div className="flex overflow-x-auto gap-[24px]">
          {/* set products to all button */}
          <div className="relative flex flex-col items-center justify-center gap-6 w-[238px] h-[197px] md:w-[300px] bg-[#424242] rounded-4xl shrink-0">
            {/* Icon */}
            <Grid2x2 className="h-12 w-12 text-white/60 transition-transform duration-300 group-hover:scale-110" />
            <h1 className="text-xl font-medium text-white">All Products</h1>
          </div>

          {/* collections */}
          {collections.map((collection) => (
            <div
              className="bg-black/20 w-[200px] h-[200px] relative rounded-4xl shrink-0"
              key={collection.id}
            >
              <Image
                src={collection.image}
                alt=""
                className="object-contain"
                fill
              />
              <h1 className="text-white text-xl font-semibold absolute bottom-3 left-3">
                {collection.name}
              </h1>
            </div>
          ))}
        </div>
      </div>

      {/* Product feed */}
      <div className="space-y-3">
        {/* top part  */}
        <div className="flex w-full justify-between px-6 ">
          <h1 className="text-xl font-semibold">10 products found</h1>

          <Link href="" className="text-base ">
            View more
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-6 max-w-fit mx-auto">
          {products.map((product, i) => (
            <Card
              className={`pt-0 border border-black/20 w-[333px] md:w-[350px] flex flex-col items-center relative group ${i + 1 > 6 && "hidden"}`}
              key={product.id}
            >
              {/* bageIcon of category */}
              <div className="absolute top-12 right-0 ">
                {product.categories.map((category) => (
                  <BadgeCard label={category} key={category} />
                ))}
              </div>

              <Link href="" className="w-[230px] h-[307px] relative">
                <Image
                  src={product.image}
                  alt=""
                  className="object-contain object-top transition-transform duration-500 ease-out group-hover:scale-110"
                  fill
                />
              </Link>
              <CardContent className="space-y-6">
                <div className="flex justify-between gap-2 justify-between">
                  <Link
                    href=""
                    className="font-semibold text-2xl line-clamp-1 flex-1"
                  >
                    {product.name}
                  </Link>
                  <h1 className="font-semibold text-2xl">${product.price}</h1>
                </div>

                <div className="flex gap-3 justify-between items-end">
                  <div className="space-y-3">
                    <h1 className="line-clamp-2">{product.description}</h1>
                    <div className="flex gap-3">
                      <StarIcon className="text-yellow-200" />
                      <p>4.5(40)</p>
                    </div>
                  </div>

                  <div className="px-3 py-3 rounded-[117px] items-center justify-center border max-w-fit max-h-fit bg-gray-100 hover:bg-gray-300 transition-all delay-150 ease-in-out cursor-pointer">
                    <Plus />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
