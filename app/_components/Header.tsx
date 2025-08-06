

"use client"

import Image from 'next/image'
import React, { useState } from 'react'
import { Home, Bell, Settings, HelpCircle, X, Menu, LogIn } from "lucide-react"
import { ExpandedTabs } from '@/components/ui/expanded-tabs'
import FlipLink from '@/components/ui/text-effect-flipper'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs'
import { Drawer, DrawerTrigger, DrawerContent ,DrawerTitle,} from "@/components/ui/drawer"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"; 
import { Button } from '@/components/ui/button'
import { useRouter } from "next/navigation"
import Link from 'next/link'

const tabs = [
  { title: "Dashboard", icon: Home },
  { title: "Notifications", icon: Bell },
  { title: "Settings", icon: Settings },
  { title: "Support", icon: HelpCircle },
]

function Header() {
  const router =  useRouter()
  const { user, isSignedIn } = useUser();
  const onSend =()=>{
    if(!user){
      router.push('/sign-in')
      return;

    }
  }

  return (
    <>
      <div className='flex justify-between items-center p-2 border-b bg-background sticky top-0 z-40'>
        <div className='flex gap-2 items-center'>
          <Link href="/">
          <Image src={'/logo.svg'} alt='logo' width={30} height={30} /></Link>
          <div>
            
            <FlipLink href=''>Tripster-ai</FlipLink>
          </div>
        </div>

        <div className='hidden md:block'>
          <ExpandedTabs tabs={tabs} />
        </div>

        <div className='hidden md:flex items-center gap-2'>
          <Button className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/50" >
            <div className="flex items-center">

              {user&& <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14" />
              </svg>}
             

              {!user? <Link href={'/sign-in'}><span className="ml-1">Get Started</span></Link>  :
              
              <Link href={'/create-trip'}>
              <span className="ml-1">Create New Trip</span></Link>
              }
              
            </div>
          </Button>

          {isSignedIn && <UserButton />}
        </div>

        {/* Mobile Menu using Shadcn Drawer */}
        <div className='md:hidden'>
          <Drawer direction="right">
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className='h-6 w-6' />
                <span className="sr-only">Open Menu</span>
              </Button>
            </DrawerTrigger>
            <DrawerContent className="w-full max-w-sm h-full bg-background p-4">
            <VisuallyHidden>
              <DrawerTitle>Mobile Navigation Menu</DrawerTitle>
            </VisuallyHidden>
              <div className='flex justify-between items-center w-full mb-10'>
                <div className='flex gap-2 items-center'>
                  <Image src={'/logo.svg'} alt='logo' width={30} height={30} />
                  <span className='font-bold text-lg'>Tripster-AI</span>
                </div>
              </div>

              {/* Corrected mobile menu items layout */}
              <div className='flex flex-col items-start w-full gap-4'>
                <ExpandedTabs tabs={tabs} />
                
                {isSignedIn ? (
                  <>
                    <Button className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/50" onClick={onSend}>
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        <span className="ml-1">Create New Trip</span>
                      </div>
                    </Button>
                    <UserButton afterSignOutUrl="/" />
                  </>
                ) : (
                  <SignInButton mode='modal'>
                    <Button className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/50">
                      <div className="flex items-center">
                        <LogIn className="h-4 w-4" />
                        <span className="ml-1">Sign In</span>
                      </div>
                    </Button>
                  </SignInButton>
                )}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </>
  )
}

export default Header;