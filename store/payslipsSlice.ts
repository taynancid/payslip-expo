import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Payslip {
  id: string;
  fromDate: string; // ISO format
  toDate: string; // ISO format
  file: any; // Bundled asset (number or URI)
}

interface PayslipsState {
  list: Payslip[];
  selectedId: string | null;
}

const initialState: PayslipsState = {
  list: [
    {
      id: "1",
      fromDate: "2025-01-01T00:00:00.000Z",
      toDate: "2025-01-31T23:59:59.000Z",
      file: require("../assets/images/react-logo.png"),
    },
    {
      id: "2",
      fromDate: "2024-12-01T00:00:00.000Z",
      toDate: "2024-12-31T23:59:59.000Z",
      file: require("../assets/images/react-logo.png"),
    },
    {
      id: "3",
      fromDate: "2024-11-01T00:00:00.000Z",
      toDate: "2024-11-30T23:59:59.000Z",
      file: require("../assets/images/react-logo.png"),
    },
  ],
  selectedId: null,
};

const payslipsSlice = createSlice({
  name: "payslips",
  initialState,
  reducers: {
    selectPayslip: (state, action: PayloadAction<string | null>) => {
      state.selectedId = action.payload;
    },
    setPayslips: (state, action: PayloadAction<Payslip[]>) => {
      state.list = action.payload;
    },
  },
});

export const { selectPayslip, setPayslips } = payslipsSlice.actions;
export default payslipsSlice.reducer;
