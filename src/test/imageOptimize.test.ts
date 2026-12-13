import { describe, expect, it, vi, afterEach } from "vitest";
import { computeTargetSize, formatBytes, optimizeImage, toSafeBaseName } from "@/lib/imageOptimize";

describe("computeTargetSize", () => {
  it("réduit une grande photo à 1 600 px en gardant le ratio", () => {
    expect(computeTargetSize(3264, 2448)).toEqual({ width: 1600, height: 1200 });
    expect(computeTargetSize(2560, 1706)).toEqual({ width: 1600, height: 1066 });
  });

  it("ne grossit jamais une image déjà petite", () => {
    expect(computeTargetSize(800, 600)).toEqual({ width: 800, height: 600 });
    expect(computeTargetSize(1600, 900)).toEqual({ width: 1600, height: 900 });
  });

  it("gère les dimensions invalides sans planter", () => {
    expect(computeTargetSize(0, 0)).toEqual({ width: 0, height: 0 });
  });
});

describe("toSafeBaseName", () => {
  it("retire les accents, espaces et l'extension", () => {
    expect(toSafeBaseName("Messe de dédicace – Bè Kpota.JPEG")).toBe("Messe_de_dedicace_Be_Kpota");
  });

  it("nettoie les noms WhatsApp", () => {
    expect(toSafeBaseName("WhatsApp Image 2026-11-25 at 15.52.48.jpeg")).toBe("WhatsApp_Image_2026-11-25_at_15_52_48");
  });

  it("donne un nom par défaut si rien ne reste", () => {
    expect(toSafeBaseName("???.png")).toBe("image");
  });
});

describe("optimizeImage", () => {
  it("laisse intacts les fichiers qui ne sont pas des images", async () => {
    const pdf = new File(["%PDF"], "livret.pdf", { type: "application/pdf" });
    const r = await optimizeImage(pdf);
    expect(r.converted).toBe(false);
    expect(r.file).toBe(pdf);
  });

  it("laisse intacts les GIF animés et les SVG", async () => {
    const gif = new File(["GIF89a"], "anim.gif", { type: "image/gif" });
    expect((await optimizeImage(gif)).file).toBe(gif);
    const svg = new File(["<svg/>"], "logo.svg", { type: "image/svg+xml" });
    expect((await optimizeImage(svg)).file).toBe(svg);
  });

  it("renvoie l'original si l'image est illisible, sans bloquer le téléversement", async () => {
    const broken = new File(["pas une image"], "cassee.jpg", { type: "image/jpeg" });
    const r = await optimizeImage(broken);
    expect(r.converted).toBe(false);
    expect(r.file).toBe(broken);
  });
});

describe("formatBytes", () => {
  it("formate en français", () => {
    expect(formatBytes(512)).toBe("512 o");
    expect(formatBytes(180 * 1024)).toBe("180 Ko");
    expect(formatBytes(3.1 * 1024 * 1024)).toBe("3,1 Mo");
  });
});

describe("Mission 04 — contraintes de taille", () => {
  it("limite la hauteur des photos verticales longues", () => {
    expect(computeTargetSize(1200, 6000)).toEqual({ width: 480, height: 2400 });
  });

  it("préserve le rapport 2:3 à la largeur maximale", () => {
    expect(computeTargetSize(2000, 3000)).toEqual({ width: 1600, height: 2400 });
  });
});

describe("Encodage WebP", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });
  it.each([4, 10, 20])("ne remplace la source que si le résultat est plus léger (%i octets)", async (size) => {
    const close = vi.fn();
    vi.stubGlobal("createImageBitmap", async () => ({ width: 800, height: 600, close }));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ drawImage: vi.fn() } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((callback) =>
      callback(new Blob([new Uint8Array(size)], { type: "image/webp" })));
    const file = new File([new Uint8Array(10)], "photo.jpg", { type: "image/jpeg" });
    const result = await optimizeImage(file);
    expect(result.converted).toBe(size < 10);
    expect(result.finalBytes).toBe(Math.min(10, size));
    expect(close).toHaveBeenCalledOnce();
  });
});
