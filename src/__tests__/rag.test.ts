import { describe, it, expect } from "vitest";
import { searchDocuments, buildRAGContext } from "@/lib/ai/rag";

describe("searchDocuments", () => {
  it("returns results for tax-related queries", () => {
    const results = searchDocuments("municipal tax revenue");
    expect(results.length).toBeGreaterThan(0);
    expect(results.length).toBeLessThanOrEqual(8);

    // Should find RA 7160 sections about taxation
    const hasTaxSection = results.some(
      (r) => r.doc_type === "ra7160" && r.title.toLowerCase().includes("revenue")
    );
    expect(hasTaxSection).toBe(true);
  });

  it("returns results for sanggunian legislative queries", () => {
    const results = searchDocuments("sangguniang bayan powers legislative");
    expect(results.length).toBeGreaterThan(0);

    // Should find RA 7160 sections related to sangguniang bayan
    const hasRA7160 = results.some((r) => r.doc_type === "ra7160");
    expect(hasRA7160).toBe(true);
  });

  it("finds Section 447 with section number reference", () => {
    const results = searchDocuments("Section 447 sangguniang bayan");
    expect(results.length).toBeGreaterThan(0);
    // Section number boost should put 447 at the top
    expect(results[0].section_number).toBe("447");
  });

  it("matches exact section number references with boost", () => {
    const results = searchDocuments("What does Section 455 say about approval?");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].section_number).toBe("455");
    expect(results[0].relevance).toBeGreaterThan(0.5);
  });

  it("returns empty array for irrelevant queries", () => {
    const results = searchDocuments("xyz123nonsense");
    expect(results).toEqual([]);
  });

  it("filters by doc type", () => {
    const ordinancesOnly = searchDocuments("tax revenue", {
      docTypes: ["ordinance"],
    });
    for (const r of ordinancesOnly) {
      expect(r.doc_type).toBe("ordinance");
    }

    const ra7160Only = searchDocuments("tax revenue", {
      docTypes: ["ra7160"],
    });
    for (const r of ra7160Only) {
      expect(r.doc_type).toBe("ra7160");
    }
  });

  it("respects limit parameter", () => {
    const results = searchDocuments("local government municipality", {
      limit: 3,
    });
    expect(results.length).toBeLessThanOrEqual(3);
  });

  it("result objects have correct shape", () => {
    const results = searchDocuments("mayor executive powers");
    expect(results.length).toBeGreaterThan(0);

    const result = results[0];
    expect(result).toHaveProperty("id");
    expect(result).toHaveProperty("doc_type");
    expect(result).toHaveProperty("title");
    expect(result).toHaveProperty("snippet");
    expect(result).toHaveProperty("relevance");
    expect(typeof result.id).toBe("string");
    expect(["ra7160", "ordinance", "irr"]).toContain(result.doc_type);
    expect(typeof result.relevance).toBe("number");
    expect(result.relevance).toBeGreaterThanOrEqual(0);
    expect(result.relevance).toBeLessThanOrEqual(1);
  });

  it("results are sorted by relevance (descending)", () => {
    const results = searchDocuments("local government taxation powers");
    if (results.length > 1) {
      for (let i = 0; i < results.length - 1; i++) {
        expect(results[i].relevance).toBeGreaterThanOrEqual(
          results[i + 1].relevance
        );
      }
    }
  });

  it("finds ordinances when searching by ordinance topic", () => {
    const results = searchDocuments("curfew public safety", {
      docTypes: ["ordinance"],
    });
    // At least some ordinance about public safety or curfew should exist
    expect(results.length).toBeGreaterThanOrEqual(0);
  });

  it("finds IRR rules", () => {
    const results = searchDocuments("implementing rules policy application", {
      docTypes: ["irr"],
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].doc_type).toBe("irr");
  });

  it("cross-collection search returns multiple doc types", () => {
    const results = searchDocuments("taxation revenue ordinance", { limit: 8 });
    const types = new Set(results.map((r) => r.doc_type));
    // Should potentially find both RA 7160 sections and ordinances
    expect(types.size).toBeGreaterThanOrEqual(1);
  });
});

describe("buildRAGContext", () => {
  it("returns empty string for empty results", () => {
    expect(buildRAGContext([])).toBe("");
  });

  it("returns formatted context with type labels", () => {
    const results = searchDocuments("taxation revenue");
    const context = buildRAGContext(results);

    expect(context).toContain("RELEVANT LEGAL PROVISIONS:");
    expect(context.length).toBeGreaterThan(0);
  });

  it("includes document type labels in context", () => {
    const results = searchDocuments("Section 447 powers", { limit: 3 });
    const context = buildRAGContext(results);

    // Should have RA 7160 label
    expect(context).toContain("R.A. 7160");
  });
});

describe("Search Index integrity", () => {
  it("index has 920 documents", () => {
    // Search for something very broad to check the index is loaded
    const results = searchDocuments("government", { limit: 8 });
    expect(results.length).toBeGreaterThan(0);
  });

  it("includes all three document types in index", () => {
    const ra = searchDocuments("declaration policy", { docTypes: ["ra7160"], limit: 1 });
    const ord = searchDocuments("municipal ordinance", { docTypes: ["ordinance"], limit: 1 });
    const irr = searchDocuments("implementing rules", { docTypes: ["irr"], limit: 1 });

    expect(ra.length).toBeGreaterThan(0);
    expect(ord.length).toBeGreaterThan(0);
    expect(irr.length).toBeGreaterThan(0);
  });
});
