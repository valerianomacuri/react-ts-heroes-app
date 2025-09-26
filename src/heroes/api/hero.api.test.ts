import { describe, expect, test } from "vitest";
import { heroApi } from "./hero.api";
import { getHeroAction } from "../actions/get-hero.action";

const BASE_URL = import.meta.env.VITE_API_URL;

describe("heroApi", () => {
  test("should be configure pointing to the testing server", () => {
    expect(heroApi).toBeDefined();
    expect(heroApi.defaults.baseURL).toBe(`${BASE_URL}/api/heroes`);
    expect(BASE_URL).toContain("3001");
    console.log(heroApi.defaults.baseURL);
  });

  test("should throw an error if hero is not found", async () => {
    const idSlug = "batman-2";
    const result = await getHeroAction(idSlug).catch((error) => {
      console.log(error);
      expect(error).toBeDefined();
      expect(error.message).toBe("Request failed with status code 404");
    });
    expect(result).toBeUndefined();
  });
});
