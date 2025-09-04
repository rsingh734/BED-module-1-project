import { greet, add } from "../src/functions";

describe("greet", () => {
  it("should return a greeting message", () => {
    expect(greet("Alice")).toBe("Hello, Alice");
  });
});

describe("add", () => {
  it("should return the sum of two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });
});
