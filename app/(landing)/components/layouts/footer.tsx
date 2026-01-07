import Image from "next/image";
import Link from "next/link";

const footer = () => {
    return <footer className="bg-dark-alternate text-white mt-52">
        <div className="container mx-auto flex justify-between pt-14 pb-24 px-5">
            <div className="w-105">
                <Image src="/images/logo-footer.svg" alt="logo sporton footer" width={187} height={44}/>
                <p className="mt-8">Engineered for endurance and designed for speed.  Experience gear that moves as fast as you do.</p>
            </div>
            <div className="w-105 grid grid-cols-2">
                <div className="flex gap-7 flex-col">
                    <Link href="#">Home</Link>
                    <Link href="#">Categories</Link>
                    <Link href="#">Products</Link>
                    <Link href="#">About Us</Link>
                </div>
                <div className="flex gap-7 flex-col">
                    <Link href="#">Instagram</Link>
                    <Link href="#">Fcaebook</Link>
                    <Link href="#">Tiktok</Link>
                    <Link href="#">Youtube</Link>
                </div>
            </div>
        </div>
        <div className="border-t border-t-white/15">
            <div className="container mx-auto flex justify-between py-6.5 px-5">
                <div>SportsOn © 2025 All Rights Reserverd.</div>
                <div className="w-105 grid grid-cols-2">
                    <Link href="#">Privacy Policy</Link>
                    <Link href="#">Terms Condition</Link>
                </div>
            </div> 
        </div>
    </footer>;
}

export default footer;