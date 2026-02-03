import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Payslip {
  id: string;
  title: string;
  fromDate: string; // ISO format
  toDate: string; // ISO format
  file: any; // Bundled asset (number or URI)
  fileUri: string;
}

interface PayslipsState {
  list: Payslip[];
  selectedId: string | null;
}

const initialState: PayslipsState = {
  list: [
    {
      id: "1",
      title: "Payslip 1",
      fromDate: "2025-01-01T00:00:00.000Z",
      toDate: "2025-01-31T23:59:59.000Z",
      file: require("../assets/images/react-logo.png"),
      fileUri:
        "https://goodshep.org.au/wp-content/uploads/2020/12/Simple-Australian-Pay-Slip.pdf",
    },
    {
      id: "2",
      title: "Payslip 2",
      fromDate: "2024-12-01T00:00:00.000Z",
      toDate: "2024-12-31T23:59:59.000Z",
      file: require("../assets/images/react-logo.png"),
      fileUri:
        "https://goodshep.org.au/wp-content/uploads/2020/12/Simple-Australian-Pay-Slip.pdf",
    },
    {
      id: "3",
      title: "Payslip 3",
      fromDate: "2024-11-01T00:00:00.000Z",
      toDate: "2024-11-30T23:59:59.000Z",
      file: require("../assets/images/react-logo.png"),
      fileUri:
        "https://goodshep.org.au/wp-content/uploads/2020/12/Simple-Australian-Pay-Slip.pdf",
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
