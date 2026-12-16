import { describe, it, expect } from "vitest";
import { generarId } from "./vias";

describe("generarId", () => {
  it("convierte el nombre en minúsculas con guiones", () => {
    expect(generarId("Canal Moreno")).toBe("canal-moreno");
  });

  it("quita tildes y convierte la ñ en n", () => {
    expect(generarId("Peñalara Pequeña")).toBe("penalara-pequena");
  });

  it("junta espacios dobles y símbolos en un solo guion", () => {
    expect(generarId("Canal   Este!!")).toBe("canal-este");
  });

  it("no deja guiones al principio ni al final", () => {
    expect(generarId("  -Vía-  ")).toBe("via");
  });

  it("devuelve un string vacío si el nombre solo tiene símbolos", () => {
    expect(generarId("!!!")).toBe("");
  });

  it("mantiene los números", () => {
    expect(generarId("Vía 2 de Gredos")).toBe("via-2-de-gredos");
  });
});