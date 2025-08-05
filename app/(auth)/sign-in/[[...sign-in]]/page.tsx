import { SignIn } from '@clerk/nextjs'
import { div } from 'framer-motion/client'

export default function Page() {
  return (
    <div className='flex items-center justify-center h-screen w-full'>
        <SignIn />
    </div>
  )
}