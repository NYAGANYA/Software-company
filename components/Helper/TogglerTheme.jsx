"use client"

import { useTheme } from 'next-themes';
import React , {useState,useEffect} from 'react'
import { BiMoon, BiSun } from 'react-icons/bi';

function TogglerTheme() {

    const [mounted, setMounted] = useState(false);

    const {theme,setTheme,systemTheme} = useTheme();

    useEffect(() => {
      setMounted(true);
    }, []);

    if(!mounted) return null;

    const currentTheme = theme === "system" ? systemTheme : theme;

  return (
    <button onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")} className="p-2 transition-all duration-500">
        {
            currentTheme === "dark" ? <BiSun className='w-6 h-6 text-yellow-400 cursor-pointer'/> : <BiMoon className='w-6 h-6 text-gray-400 cursor-pointer'/>
        }
    </button>
  )
}

export default TogglerTheme