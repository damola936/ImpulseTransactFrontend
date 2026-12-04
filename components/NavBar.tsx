import { NavBarData } from "@/Data/NavBarData";
import Link from "next/link";
import { HugeiconsIcon } from '@hugeicons/react';
import { Lightning } from '@hugeicons/core-free-icons';

function NavBar({ links }: { links: NavBarData[] }) {
    return (
        <div className={'flex w-full max-w-6xl mx-auto px-6 md:px-12 items-center justify-between py-5'}>
            <Link href={'/'} className="flex items-center">
                <div className="flex items-center gap-1">
                    <HugeiconsIcon icon={Lightning} className="text-primary" size={20} />
                    <h1 className='text-2xl font-bold text-primary'>Impulse Transact</h1>
                </div>
            </Link>
            <div className="flex items-center gap-4">
                {links.map((link: NavBarData) => <Link href={link.link} className={'cursor-pointer text-primary hover:underline'} key={link.title}>{link.title}</Link>)}
            </div>
        </div>
    );
}

export default NavBar;