import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { AuthProvider, useAuth } from "@/hooks/useAuth";

type MockSession = { user: { id: string; email: string } } | null;
const account = (id: string) => ({ user: { id, email: id + "@example.invalid" } });
let notify: (event: string, session: MockSession) => void;
const { read, subscribe, unsubscribe } = vi.hoisted(() => ({ read: vi.fn(), subscribe: vi.fn(), unsubscribe: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { onAuthStateChange: (cb: typeof notify) => { notify = cb; subscribe(); return { data: { subscription: { unsubscribe } } }; } },
    from: () => ({ select: () => ({ eq: read }) }),
  },
}));
function Status() {
  const { user, isAdmin, isEditor, rolesError, loading, retryRoles } = useAuth();
  return <><output>{loading ? "chargement" : !user ? "déconnecté" : rolesError ? "erreur" : isAdmin ? "admin" : isEditor ? "éditeur" : "sans accès"}</output><button onClick={retryRoles}>Réessayer</button></>;
}
const flush = () => act(async () => { await vi.runOnlyPendingTimersAsync(); });
const status = () => screen.getByRole("status").textContent;
beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.resetAllMocks(); });

describe("Mission 08 — contrôle des sessions", () => {
  it.each([["admin", "admin"], ["editor", "éditeur"], ["viewer", "sans accès"], [null, "sans accès"]])("respecte uniquement les droits existants (%s)", async (role, expected) => {
    read.mockResolvedValue({ data: role ? [{ role }] : [], error: null });
    render(<AuthProvider><Status /></AuthProvider>);
    act(() => notify("INITIAL_SESSION", account("test")));
    expect(status()).toBe("chargement");
    await flush();
    expect(status()).toBe(expected);
    expect(read).toHaveBeenCalledWith("user_id", "test");
  });
  it("différencie les erreurs réseau du compte non autorisé et réessaie sans nouvelle connexion", async () => {
    read.mockResolvedValueOnce({ data: null, error: { message: "indisponible" } }).mockResolvedValueOnce({ data: [{ role: "admin" }], error: null });
    render(<AuthProvider><Status /></AuthProvider>);
    act(() => notify("INITIAL_SESSION", account("local")));
    await flush();
    expect(status()).toBe("erreur");
    fireEvent.click(screen.getByText("Réessayer"));
    expect(status()).toBe("chargement");
    await flush();
    expect(status()).toBe("admin");
    expect(subscribe).toHaveBeenCalledTimes(1);
  });
  it("ne présente pas une erreur réseau comme un compte sans autorisation pendant le rafraîchissement", async () => {
    read.mockRejectedValueOnce(new Error("réseau")).mockResolvedValueOnce({ data: [{ role: "editor" }] });
    render(<AuthProvider><Status /></AuthProvider>);
    act(() => notify("INITIAL_SESSION", account("local")));
    await flush();
    expect(status()).toBe("erreur");
    act(() => notify("TOKEN_REFRESHED", account("local")));
    expect(status()).toBe("erreur");
    await flush();
    expect(status()).toBe("éditeur");
  });
  it("garde une session valide pendant le rafraîchissement et retire les privilèges révoqués", async () => {
    read.mockResolvedValueOnce({ data: [{ role: "admin" }] }).mockResolvedValueOnce({ data: [{ role: "editor" }] });
    render(<AuthProvider><Status /></AuthProvider>);
    act(() => notify("INITIAL_SESSION", account("local")));
    await flush();
    act(() => notify("TOKEN_REFRESHED", account("local")));
    expect(status()).toBe("admin");
    await flush();
    expect(status()).toBe("éditeur");
  });
  it("ne réattribue jamais des droits tardifs après changement de compte", async () => {
    let resolve!: (value: unknown) => void;
    read.mockReturnValueOnce(new Promise(r => { resolve = r; })).mockResolvedValueOnce({ data: [], error: null });
    render(<AuthProvider><Status /></AuthProvider>);
    act(() => notify("INITIAL_SESSION", account("ancien")));
    act(() => vi.runOnlyPendingTimers());
    act(() => notify("SIGNED_IN", account("nouveau")));
    expect(status()).toBe("chargement");
    await flush();
    expect(status()).toBe("sans accès");
    await act(async () => { resolve({ data: [{ role: "admin" }] }); });
    expect(status()).toBe("sans accès");
  });
  it("déconnecte sans conserver des droits", async () => {
    read.mockResolvedValue({ data: [{ role: "admin" }] });
    render(<AuthProvider><Status /></AuthProvider>);
    act(() => notify("INITIAL_SESSION", account("local")));
    await flush();
    expect(status()).toBe("admin");
    act(() => notify("SIGNED_OUT", null));
    expect(status()).toBe("déconnecté");
  });
});
