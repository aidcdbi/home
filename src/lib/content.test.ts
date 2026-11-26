import { describe, expect, it } from "vitest";
import { projectSchema, projects, publications, team, news } from "./content";

describe("AIDC content", () => {
  it("validates seeded projects", () => {
    expect(projects).toHaveLength(3);
    projects.forEach((project) => expect(projectSchema.parse(project)).toEqual(project));
  });
  it("contains the required placeholder seed counts", () => {
    expect(publications).toHaveLength(3);
    expect(team).toHaveLength(6);
    expect(news).toHaveLength(3);
  });
});
