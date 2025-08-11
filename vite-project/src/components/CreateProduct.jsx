import { useEffect, useState } from "react";
import useUserStore from "../stores/userStore.js";
import ProductForm from "./ProductForm.jsx";


function CreateProduct() {
	const user = useUserStore(state => state.user)
	const [isOpen, setIsOpen] = useState(false)

	useEffect(() => {
		if (isOpen) {
			document.getElementById('postProduct-modal').showModal()
		} else {
			document.getElementById('postProduct-modal').close()
		}
	}, [isOpen])
	return (
		<>
			<div
                className="w-full h-32 bg-white flex items-center justify-center rounded-lg shadow-md cursor-pointer
                           hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 ease-in-out"
                onClick={() => setIsOpen(true)}
            >
                <span className="text-gray-400 text-6xl font-light">+</span>
            </div>
			<dialog id='postProduct-modal' className='modal' onClose={() => setIsOpen(false)}>
				<div className="modal-box">
					{isOpen && <ProductForm />}
					<form method="dialog">
						<button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
					</form>
				</div>
			</dialog>
		</>
	)
}

export default CreateProduct