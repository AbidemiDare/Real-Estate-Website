"use client";

import Image from "next/image";

const Preloader = () => {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                <Image src="/rapha.jpg" alt="rapha logo" width={0} height={0} className="w-24 h-auto" sizes="100vw"/>
                <div className="w-10 h-10 border-4 border-[#FFD700] border-t-transparent rounded-full animate-spin"></div>
            </div>
        </div>
    );
};

export default Preloader;