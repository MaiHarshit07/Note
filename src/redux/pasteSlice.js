import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  pastes: JSON.parse(localStorage.getItem("pastes") || "[]"),
  //agr ls me aisa khuch hoga to kya hoga aur nahi hoga to kya milega?
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPaste: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast("paste created successfully");
      //key hai pastes value hai state.paste
    },

    updateToPaste: (state, action,title  ) => {
      // added a check  ki agr title already exist kar raha hoga to toast dedo ki title exists aur try some other title

      // iske liye local storage se sare titles ko check karna padega aur agr ho to conditional ki help se toast dedo
      // localStorage.getItem() ka use karte hain jab data access karna ho tab par agar json format me save hai tab us case me parse karna hoga

      if (JSON.parse(localStorage.getItem(title) )) {
        toast.success("this title already exist.");
      } else {
        const paste = action.payload;
        state.pastes.push(paste);
        //ye to ab centralised store k andar aagaya hai ab local storage k andar bhi update karna hai....
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Created Successfully");
      }
    },

    resetAllPastes: (state, action) => {},

    removeFromPaste: (state, action) => {},
  },
});

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, resetAllPastes, removeFromPaste } =
  pasteSlice.actions;

export default pasteSlice.reducer;

// react hot toast website se uthao link use install karo aur tost banao matlab ki  kaam hone p ye bata de ki paste is created
// main .jsx k andarr toaster component ko add karo impoet karo 47 min
