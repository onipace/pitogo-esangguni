import { describe, it, expect } from "vitest";
import {
  ELLA_SYSTEM_PROMPT,
  OBRA_DRAFT_PROMPT,
  OBRA_REVIEW_PROMPT,
  YALA_SYSTEM_PROMPT,
} from "@/lib/ai/prompts";

describe("System Prompts", () => {
  it("ELLA prompt references R.A. 7160", () => {
    expect(ELLA_SYSTEM_PROMPT).toContain("R.A. 7160");
    expect(ELLA_SYSTEM_PROMPT).toContain("E.L.L.A.");
    expect(ELLA_SYSTEM_PROMPT).toContain("Pitogo");
  });

  it("ELLA prompt mandates citation format", () => {
    expect(ELLA_SYSTEM_PROMPT).toContain("[Section");
    expect(ELLA_SYSTEM_PROMPT).toContain("cite");
  });

  it("ELLA prompt supports bilingual", () => {
    expect(ELLA_SYSTEM_PROMPT).toContain("English");
    expect(ELLA_SYSTEM_PROMPT).toContain("Tagalog");
  });

  it("OBRA draft prompt specifies ordinance structure", () => {
    expect(OBRA_DRAFT_PROMPT).toContain("TITLE");
    expect(OBRA_DRAFT_PROMPT).toContain("WHEREAS");
    expect(OBRA_DRAFT_PROMPT).toContain("EFFECTIVITY");
    expect(OBRA_DRAFT_PROMPT).toContain("Section 447");
  });

  it("OBRA review prompt returns JSON structure", () => {
    expect(OBRA_REVIEW_PROMPT).toContain("overallScore");
    expect(OBRA_REVIEW_PROMPT).toContain("risks");
    expect(OBRA_REVIEW_PROMPT).toContain("structuralIssues");
    expect(OBRA_REVIEW_PROMPT).toContain("missingSections");
    expect(OBRA_REVIEW_PROMPT).toContain("JSON");
  });

  it("YALA prompt is citizen-friendly", () => {
    expect(YALA_SYSTEM_PROMPT).toContain("Y.A.L.A.");
    expect(YALA_SYSTEM_PROMPT).toContain("citizen");
    expect(YALA_SYSTEM_PROMPT).toContain("simple");
    expect(YALA_SYSTEM_PROMPT).toContain("Pitogo");
  });

  it("YALA prompt covers key services", () => {
    expect(YALA_SYSTEM_PROMPT).toContain("permits");
    expect(YALA_SYSTEM_PROMPT).toContain("taxes");
    expect(YALA_SYSTEM_PROMPT).toContain("clearances");
  });

  it("all prompts are non-empty and substantial", () => {
    const prompts = [ELLA_SYSTEM_PROMPT, OBRA_DRAFT_PROMPT, OBRA_REVIEW_PROMPT, YALA_SYSTEM_PROMPT];
    for (const prompt of prompts) {
      expect(prompt.length).toBeGreaterThan(100);
    }
  });
});
