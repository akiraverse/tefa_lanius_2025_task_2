
import { LoginForm } from "@/components/login-form"
import Image from "next/image"

export default function Page() {
  return (
    <div className="min-h-svh w-full h-full flex flex-row items-center justify-center">
      <div className="w-3/5 h-screen bg-gradient-to-tr from-blue-500 to-green-500">
      </div>
      <div className="w-2/5 m-28">
        <LoginForm/>
      </div>
    </div>
  )
}
