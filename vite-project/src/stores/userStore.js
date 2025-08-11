import {create} from "zustand"
import { authApi } from "../api/authApi"
import {persist, createJSONStorage} from "zustand/middleware"

const useUserStore= create(persist((set,get)=>({
   
    user:null,
    token:'',
    login: async (input) => {
        try {
          const rs = await authApi.post("/login", input);

          
          console.log("Response object (rs) received in userStore:", rs);
          console.log("rs.data object:", rs.data);

          
          if (rs.data && rs.data.token && rs.data.user) {
            console.log("ตั้งค่า State: ได้รับ token และ user ใน rs.data");
            set({ token: rs.data.token, user: rs.data.user });
            return rs;
          }
          else if (rs.token && rs.user) { 
            console.log("ตั้งค่า State: ได้รับ token และ user ที่ root level");
            set({ token: rs.token, user: rs.user }); 
            return rs;
          }
          else {
            console.error("Login API response structure is unexpected:", rs);
            throw new Error("Invalid response from server. Missing token or user data.");
          }
        } catch (error) {
          console.error("Login failed in userStore (caught error):", error.response?.data || error.message);
          throw error;
        }
      },
    logout:()=>set({token:'', user:null})
}),{
    name:'userState',
    storage:createJSONStorage(()=>localStorage)
    }
))

export default useUserStore