import { renderWithProviders } from "@/utils/test-utils";
import { fireEvent, screen } from "@testing-library/react-native";
import PayslipListScreen from "../index";

// Mock useRouter
const mockPush = jest.fn();
jest.mock("expo-router", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

const mockPayslips = [
  {
    id: "1",
    title: "Monthly Payslip",
    fromDate: "2024-01-01T00:00:00.000Z",
    toDate: "2024-01-31T00:00:00.000Z",
    file: "path/to/file",
    fileUri: "http://example.com/file.pdf",
  },
];

describe("PayslipListScreen", () => {
  it("renders the list of payslips", () => {
    renderWithProviders(<PayslipListScreen />, {
      preloadedState: {
        payslips: {
          list: mockPayslips,
          selectedId: null,
        },
      },
    });

    expect(screen.getByText("Your Payslips")).toBeTruthy();
    expect(screen.getByText("Monthly Payslip")).toBeTruthy();
  });

  it("navigates to detail view on press", () => {
    renderWithProviders(<PayslipListScreen />, {
      preloadedState: {
        payslips: {
          list: mockPayslips,
          selectedId: null,
        },
      },
    });

    fireEvent.press(screen.getByText("Monthly Payslip"));
    expect(mockPush).toHaveBeenCalledWith("/payslips/1");
  });
});
