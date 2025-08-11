import { useState } from "react";
import useUserStore from "../stores/userStore.js";
import { toast } from "react-toastify";
import usePostStore from "../stores/postStore.js"; 
import AddPicture from "./AddPicture.jsx"; 
// ---

function ProductForm() {
    const user = useUserStore(state => state.user);
    const token = useUserStore(state => state.token);
    // --- แก้ไข 1: ลบการประกาศซ้ำ. สามารถดึงทั้งคู่ในคราวเดียว หรือแยกกันก็ได้ ---
    const createProduct = usePostStore(state => state.createProduct);
    const loading = usePostStore(state => state.loading); // ดึงสถานะ loading อย่างถูกต้อง
    // ---

    const [productName, setProductName] = useState('')
    const [title, setTittle] = useState('');
    const [rarity, setRarity] = useState('');
    const [price, setPrice] = useState('')
    const [addPic, setAddPic] = useState(false);
    const [file, setFile] = useState(null);

    const hdlCreateProduct = async () => {
        try {
            const body = new FormData();
            body.append("productName",productName)
            body.append("title", title);
            body.append("rarity", rarity)
            body.append("price", price)
            if (file) {
                // --- แก้ไข 2: เรียกใช้ append บนอ็อบเจกต์ 'body' ---
                body.append('file', file);
            }
            const resp = await createProduct(body, token, user);
            toast.success(resp.data.productName || resp.data.title || "Product created successfully!");
            document.getElementById("postproduct-modal")?.close();
            
            setProductName('');
            setTittle('');
            setRarity('');
            setPrice('');
            setFile(null);
            setAddPic(false);

        } catch (err) {
            // --- ปรับปรุงการจัดการข้อความ Error ---
            const errMsg = err.response?.data?.error || err.response?.data?.message || err.message || "An unknown error occurred!";
            toast.error(errMsg);
        }
    };

    return (
        <div className="flex flex-col gap-2">
            <h3 className="text-xl text-center">
                {loading && <span className="loading loading-ball loading-sm"></span>}
                Create Product 
            </h3>
            
            <div className="divider mt-1 mb-0"></div>
    
            <textarea className="textarea textarea-ghost w-full"
                placeholder={`คุณอยากขายอะไร, ${user?.username ||  'user'}?`}
                // ---
                value={productName}
                onChange={e => setProductName(e.target.value)}
                rows={title.split('\n').length}>
            </textarea>
             <textarea className="textarea textarea-ghost w-full"
                placeholder={`title`}
                // ---
                value={title}
                onChange={e => setTittle(e.target.value)}
                rows={title.split('\n').length}>
            </textarea>
            <textarea className="textarea textarea-ghost w-full"
                placeholder={`rarity`}
                // ---
                value={rarity}
                onChange={e => setRarity(e.target.value)}
                rows={title.split('\n').length}>
            </textarea>
            <textarea className="textarea textarea-ghost w-full"
                placeholder={`price`}
                // ---
                value={price}
                onChange={e => setPrice(e.target.value)}
                rows={title.split('\n').length}>
            </textarea>
            
            {addPic &&
                <AddPicture file={file} setFile={setFile} />
            }
            <div className="flex justify-between border rounded-lg p-2 items-center cursor-pointer">
                <p>เพิ่มรูปภาพสำหรับสินค้าของคุณ</p> {/* เปลี่ยนข้อความให้สอดคล้อง */}
                <div className="flex justify-center items-center w-10 h-10 rounded-full bg-slate-100 
                 hover:bg-slate-200 active:scale-110"
                    onClick={() => setAddPic(prv => !prv)}
                >

                </div>
            </div>
            <button className="btn btn-sm btn-primary"
                onClick={hdlCreateProduct}
                disabled={title.trim().length === 0 && !file}
            >สร้างสินค้า</button>
        </div>
    );
}

export default ProductForm;