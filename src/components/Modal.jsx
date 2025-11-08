import { X } from "lucide-react"

const Modal = ({ hideheader, isOpen, onClose, children, title }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed justify-center items-center flex inset-0  z-50 h-full w-full ">
            <div className="relative flex flex-col rounded-lg  bg-white shadow-lg overflow-hidden">
                {/* header */}
                {!hideheader && (
               <div className="flex
                 justify-between px-4 py-4"> 
                 <h3>{title}</h3> 
                  <button className="" onClick={onClose}> <X size={24} /></button>      
                 </div>)}
                
                <div className="flex-1 overflow-y-auto ">{children}</div>
            </div>
        </div>
    )
}

export default Modal
