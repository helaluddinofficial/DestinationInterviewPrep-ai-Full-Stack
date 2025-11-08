import {Menu, Sun} from "lucide-react"
import { useState } from "react"
import LoginForm from "./LoginForm"
import Modal from "./Modal"
import SignUpForm from "./SignUp"

const Navbar = () => {
    const [open,setOpen]=useState(false)
      const [curentPage,setCurrentPage]=useState("login")
  return (
    <div className="bg-stone-500 h-16 px-4 py-4 flex justify-between gap-7 items-center ">
      <div className="flex gap-4 "> <Menu/><h3>InterViewPrep </h3></div>
      <div  className="flex gap-4 "> <button className="relative " onClick={()=>setOpen(!open)}>Login</button> <button><Sun/></button></div>

      <Modal isOpen={open} title="Enter Your Credential" onClose={()=>{setCurrentPage("login"),setOpen(false)}} hideheader={false}>
        <div> {curentPage==="login" &&(<LoginForm/>)} {curentPage==="signup" &&(<SignUpForm/>)}  </div>
      </Modal>
    </div>
  )
}

export default Navbar
