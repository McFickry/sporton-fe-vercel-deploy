import Link from "next/link";
import Image from "next/image";
import { FiPlus } from "react-icons/fi";
import Button from "../ui/button";

const productList = [
    {
        name: "SportsOn Product 1",
        category: "Running",
        price: 329000,
        imgUrl: "product-1.png",
    },
    {
        name: "SportsOn Product 2",
        category: "Tennis",
        price: 512000,
        imgUrl: "product-2.png",
    },
    {
        name: "SportsOn Product 3",
        category: "Running",
        price: 600000,
        imgUrl: "product-3.png",
    },
    {
        name: "SportsOn Product 4",
        category: "Running",
        price: 387000,
        imgUrl: "product-4.png",
    },
    {
        name: "SportsOn Product 5",
        category: "Badminton",
        price: 256000,
        imgUrl: "product-5.png",
    },
    {
        name: "SportsOn Product 6",
        category: "Basketball",
        price: 741000,
        imgUrl: "product-6.png",
    },
    {
        name: "SportsOn Product 7",
        category: "Running",
        price: 210000,
        imgUrl: "product-7.png",
    },
    {
        name: "SportsOn Product 8",
        category: "Running",
        price: 341000,
        imgUrl: "product-8.png",
    },
]

const ProductsSection = () => {
    return (
        <section id="products-section" className="container mx-auto mt-32 px-5">
            <h2 className="font-bold italic text-4xl text-center mb-11">
                <span className="text-primary">OUR</span> PRODUCTS
            </h2>
            <div className="grid grid-cols-4 gap-5">
                {
                    productList.map((product, index) =>(
                        <Link href="#" key={index} className="p-1.5 bg-white hover:drop-shadow-xl duration-300">
                            <div className="bg-primary-light aspect-square w-full flex justify-center items-center relative">
                                <Image src={`/images/products/${product.imgUrl}`} alt={product.name} width={300} height={300} className="aspect-square object-contain"/>
                                <Button className="w-10 h-10 p-2! bg-primary absolute right-3 top-3"><FiPlus size={24}/></Button>
                            </div>
                            <h3 className="font-medium text-lg mb-1.5 mt-4">{product.name}</h3>
                            <div className="flex justify-between mb-8">
                                <div className="text-gray-500">{product.category}</div>
                                <div className="font-medium text-primary">
                                    {Intl.NumberFormat("id-ID", {
                                        style: "currency",
                                        currency: "IDR",
                                        maximumSignificantDigits: 3,
                                    }).format(product.price)}
                                </div>
                            </div>
                        </Link>
                    ))
                }
            </div>
        </section>
    );
};

export default ProductsSection