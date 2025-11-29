import React from "react";
import { render, screen } from "@testing-library/react";
import Prayer from "../components/Prayer";

describe("Prayer Component", () => {
  const props = {
    name: "الفجر",
    time: "05:30",
    image: "fake.jpg",
    textStyle: { color: "black" },
    isNext: true,
  };

  test("renders prayer name", () => {
    render(<Prayer {...props} />);
    expect(screen.getByText("الفجر")).toBeInTheDocument();
  });

  test("renders prayer time", () => {
    render(<Prayer {...props} />);
    expect(screen.getByText("05:30")).toBeInTheDocument();
  });
});
