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
  {
    id: "2",
    title: "Weekly Payslip",
    fromDate: "2024-01-01T00:00:00.000Z",
    toDate: "2024-01-31T00:00:00.000Z",
    file: "path/to/file",
    fileUri: "http://example.com/file.pdf",
  },
];

describe("PayslipListScreen", () => {
  beforeEach(() => {
    renderWithProviders(<PayslipListScreen />, {
      preloadedState: {
        payslips: {
          list: mockPayslips,
          selectedId: null,
        },
      },
    });
  });

  it("renders the list of payslips", () => {
    expect(screen.getByText("Monthly Payslip")).toBeTruthy();
  });

  it("navigates to detail view on press", () => {
    fireEvent.press(screen.getByText("Monthly Payslip"));
    expect(mockPush).toHaveBeenCalledWith("/payslips/1");
  });

  it("filter payslips by search query", () => {
    fireEvent.changeText(
      screen.getByPlaceholderText("Search payslips..."),
      "Weekly",
    );
    expect(screen.getByText("Weekly Payslip")).toBeTruthy();
  });

  it("shows empty state when no payslips are found", () => {
    fireEvent.changeText(
      screen.getByPlaceholderText("Search payslips..."),
      "yearly",
    );
    expect(screen.getByText("No payslips found")).toBeTruthy();
  });
});
