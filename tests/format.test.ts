import { describe, expect, it } from "vitest";
import { formatAmount, formatDate } from "../src/frontend/utils/format";

describe("formatDate", () => {
    it("formats UTC dates", () => {
        expect(formatDate("2023-01-02")).toBe("Jan 2, 2023");
    });
});

describe("formatAmount", () => {
    it("formats positive amounts", () => {
        expect(formatAmount("1400")).toBe("$1,400.00");
    });

    it("wraps negative amounts", () => {
        expect(formatAmount(-42.5)).toBe("($42.50)");
    });
});
