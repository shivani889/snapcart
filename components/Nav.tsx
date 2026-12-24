"use client"
import { Boxes, ClipboardList, LogOut, Menu, Package, PlusCircle, Search, ShoppingCartIcon, User, X } from "lucide-react";
import mongoose from "mongoose";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { signOut } from "next-auth/react";
import { createPortal } from "react-dom";
interface IUser {
    _id: mongoose.Types.ObjectId
    name: string
    email: string
    password: string
    mobile?: string
    role: "user" | "admin" | "deliveryBoy"
    image?: string
}
function Nav({ user }: { user: IUser }) {
    const [open, setOpen] = useState(false)
    const profileDropDown = useRef<HTMLDivElement>(null)
    const [searchBarOpen, setSearchBarOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileDropDown.current && !profileDropDown.current.contains(event.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    const sideBar = menuOpen ? createPortal(
        <AnimatePresence>
            <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 100 }}
                transition={{ duration: 0.4 }}
                className='fixed top-0 left-0 h-full w-[75%] sm:w-[60%] z-[9999] bg-linear-to-b from-green-800/90 via-green-700/80 to-green-900/90 backdrop-blur-xl border-r border-green-400/20 shadow-[0_0_50px_-10px_rgba(0,255,100,0.3)] flex flex-col p-6 text-white'
            >
                <div className="flex justify-between items-center mb-2">
                    <h1 className="font-extrabold text-xl tracking-wide text-white/90">Admin Dashboard</h1>
                    <button className="text-white/80 hover:text-red-400 text-2xl font-bold transition" onClick={() => setMenuOpen(false)}><X /></button>
                </div>
                <div className="flex items-center gap-3 p-3 mt-3 rounded-xl bg-white/10 hover:bg-white/100 transition-all shadow-inner">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-green-400/60 shadow-lg flex justify-center items-center">
                        {user.image ? <Image src={user.image} alt='user' fill className='object-cover rounded-full' /> : <User />}
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-white">{user.name}</h2>
                        <p className="text-xs text-green-200 capitalize tracking-wide">{user.role}</p>
                    </div>
                </div>
                <div className="flex flex-col gap-4 mt-4">
                     <Link href={"/admin/add-grocery"} className="flex items-center gap-2 bg-white/15 text-white font-semibold px-4 py-2 rounded-full border border-white/40 hover:bg-white hover:text-green-700 active:scale-95 transition-all"><PlusCircle className="w-5 h-5" />
                            Add Grocery</Link>
                        <Link href={""} className="flex items-center gap-2 bg-white/15 text-white font-semibold px-4 py-2 rounded-full border border-white/40 hover:bg-white hover:text-green-700 active:scale-95 transition-all"><Boxes className="w-5 h-5" />View Grocery</Link>
                        <Link href={""} className="flex items-center gap-2 bg-white/15 text-white font-semibold px-4 py-2 rounded-full border border-white/40 hover:bg-white hover:text-green-700 active:scale-95 transition-all"><ClipboardList className="w-5 h-5" />Manage Order</Link>
                </div>
                <div className="my-5 border-t border-white/20"></div>
                <div className="flex items-center gap-2  cursor-pointer font-semibold text-red-300" onClick={async () => {
        await signOut({ redirect: false })
        window.location.assign("/login")
    }}>
                    <LogOut className="w-5 h-5 "/> Logout
                </div>
            </motion.div>
        </AnimatePresence>, document.body
    ) : null

    return (
        <div className='w-[95%] fixed top-4 left-1/2 -translate-x-1/2 bg-linear-to-r from-green-500 to-green-700 rounded-2xl shadow-lg shadow-black/30 flex justify-between items-center h-20 px-4 md:px-8 z-50'>
            <Link href={"/"} className='text-white font-extrabold text-2xl sm:text-3xl tracking-wide hover:scale-105 transition-transform'>Snapcart</Link>
            {user.role == "user" && <form className='hidden md:flex items-center bg-white rounded-full px-4 py-2 w-1/2 max-w-lg shadow-md'>
                <Search className='text-gray-500 w-5 h-5 mr-2' />
                <input type="text" placeholder="Search..." className='w-full bg-transparent outline-none text-gray-700 placeholder-gray-400' />
            </form>}

            <div className='flex items-center space-x-4 relative'>
                {user.role == "user" && <>  <div className='bg-white rounded-full w-11 h-11 flex items-center justify-center shadow-md hover:scale-105 transition md:hidden' onClick={() => setSearchBarOpen((prev) => !prev)}>
                    <Search className='text-green-600 w-6 h-6' />
                </div>


                    <Link href={""} className='relative bg-white rounded-full w-11 h-11 flex items-center justify-center shadow-md hover:scale-105 transition'>
                        <ShoppingCartIcon className='text-green-600 w-6 h-6' />
                        <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow'>0</span>
                    </Link></>}

                {user.role == "admin" && <>
                    <div className="hidden md:flex items-center gap-4">
                        <Link href={"/admin/add-grocery"} className="flex items-center gap-2 bg-white/15 text-white font-semibold px-4 py-2 rounded-full border border-white/40 hover:bg-white hover:text-green-700 active:scale-95 transition-all"><PlusCircle className="w-5 h-5" />
                            Add Grocery</Link>
                        <Link href={""} className="flex items-center gap-2 bg-white/15 text-white font-semibold px-4 py-2 rounded-full border border-white/40 hover:bg-white hover:text-green-700 active:scale-95 transition-all"><Boxes className="w-5 h-5" />View Grocery</Link>
                        <Link href={""} className="flex items-center gap-2 bg-white/15 text-white font-semibold px-4 py-2 rounded-full border border-white/40 hover:bg-white hover:text-green-700 active:scale-95 transition-all"><ClipboardList className="w-5 h-5" />Manage Order</Link>
                    </div>
                    <div className="md:hidden bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md" onClick={() => setMenuOpen(prev => !prev)}>
                        <Menu className='text-green-600 w-6 h-6' />
                    </div>
                </>}


                <div className='relative' ref={profileDropDown}>
                    <div className='flex items-center justify-center w-11 h-11 rounded-full overflow-hidden bg-white shadow-md hover:scale-105 transition-transform' onClick={() => setOpen(prev => !prev)}>
                        {user.image ? <Image src={user.image} alt='user' fill className='object-cover rounded-full' /> : <User />}
                    </div>
                    <AnimatePresence>
                        {open &&
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                                className='absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50'>
                                <div className='flex items-center gap-3 px-3 py-2 border-b border-gray-100'>
                                    <div className='w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center'>
                                        {user.image ? <Image src={user.image} alt='user' fill className='rounded-full object-cover' /> : <User />}
                                    </div>
                                    <div>
                                        <p className='font-semibold text-gray-800'>{user.name}</p>
                                        <p className='text-sm text-gray-500 capitalize'>{user.role}</p>
                                    </div>
                                </div>
                                {user.role == "user" && <Link href={""} className='flex items-center gap-2 px-3 py-3 hover:bg-green-50 rounded-lg text-gray-700 font-medium' onClick={() => setOpen(false)}><Package className='w-5 h-5 text-green-500' />My Order</Link>}

                                <button className='flex items-center gap-2 w-full text-left px-3 py-3 hover:bg-red-50 rounded-lg text-gray-700 font-medium'
                                    onClick={async () => {
                                        setOpen(false)
                                        await signOut({ redirect: false })
                                        window.location.assign("/login")
                                    }}
                                >
                                    <LogOut className='w-5 h-5 text-red-500' />
                                    Logout

                                </button>
                            </motion.div>}
                    </AnimatePresence>
                    <AnimatePresence>
                        {searchBarOpen
                            &&
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                                className='fixed top-24 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-full shadow-lg z-40 flex items-center px-4 py-2'
                            >
                                <Search className='text-gray-500 w-5 h-5 mr-2' />
                                <form className="grow">
                                    <input type="text" className='w-full outline-none text-gray-700' placeholder='Search...' />
                                </form>
                                <button onClick={() => setSearchBarOpen(false)}>
                                    <X className='text-gray-500 w-5 h-5' />
                                </button>
                            </motion.div>
                        }
                    </AnimatePresence>

                </div>
            </div>
            {sideBar}
        </div>
    )
}

export default Nav;