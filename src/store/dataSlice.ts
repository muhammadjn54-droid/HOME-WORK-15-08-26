import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface JobItem {
  id: number;
  job: string;
  status: boolean;
}

interface DataState {
  dataRedex: JobItem[];
}

const initialState: DataState = {
  dataRedex: [
    { id: 1, job: "doctor", status: true },
    { id: 2, job: "Master", status: true },
    { id: 3, job: "engineer", status: true },
  ],
};

export const dataSlice = createSlice({
  name: "dataSlice",
  initialState,
  reducers: {
    addJob: (state, action: PayloadAction<JobItem>) => {
      state.dataRedex.push(action.payload);
    },
    deleteUser:(state,{payload}) => {
      state.dataRedex = state.dataRedex.filter((item) => item.id !== payload)
    }
  },
});

export const { addJob, deleteUser } = dataSlice.actions;
export default dataSlice.reducer;