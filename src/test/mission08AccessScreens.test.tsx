import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import AuthPage from "@/pages/AuthPage";
import AdminPage from "@/pages/AdminPage";

const { password, google, nativeGoogle, isPreview, reset, getSession, localSignOut, toast, retryRoles, auth } = vi.hoisted(() => ({
  password: vi.fn(), google: vi.fn(), nativeGoogle: vi.fn(), isPreview: vi.fn(), reset: vi.fn(), getSession: vi.fn(), localSignOut: vi.fn(), toast: vi.fn(), retryRoles: vi.fn(),
  auth: { user: { id: "local", email: "local@example.invalid" } as { id: string; email: string } | null, isAdmin: false, isEditor: false, loading: false, rolesError: false },
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { getSession, signInWithPassword: password, signInWithOAuth: nativeGoogle, resetPasswordForEmail: reset, signOut: localSignOut }, from: () => { throw new Error("Aucun appel base autorisé dans ces tests"); } } }));
vi.mock("@/lib/mission08GooglePreview", () => ({ isMission08GooglePreview: isPreview }));
vi.mock("@/integrations/lovable/index", () => ({ lovable: { auth: { signInWithOAuth: google } } }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ ...auth, retryRoles, signOut: localSignOut }) }));
vi.mock("@/hooks/use-toast", () => ({ toast, useToast: () => ({ toast }) }));

const authScreen = () => render(<MemoryRouter initialEntries={["/auth"]}><Routes><Route path="/auth" element={<AuthPage />} /><Route path="/admin" element={<div>Destination admin simulée</div>} /></Routes></MemoryRouter>);
const adminScreen = () => render(<MemoryRouter initialEntries={["/admin"]}><Routes><Route path="/admin" element={<AdminPage />} /><Route path="/auth" element={<div>Destination connexion simulée</div>} /></Routes></MemoryRouter>);
beforeEach(() => {
  Object.assign(auth, { user: { id: "local", email: "local@example.invalid" }, isAdmin: false, isEditor: false, loading: false, rolesError: false });
  getSession.mockResolvedValue({ data: { session: null } });
  password.mockResolvedValue({ error: null });
  google.mockResolvedValue({ error: null, redirected: false });
  nativeGoogle.mockResolvedValue({ data: { url: "https://accounts.google.com/fake-test" }, error: null });
  isPreview.mockReturnValue(false);
  reset.mockResolvedValue({ error: null });
  localSignOut.mockResolvedValue({ error: null });
});
afterEach(() => { cleanup(); vi.resetAllMocks(); });

describe("Mission 08 — écrans et continuité des parcours, services simulés", () => {
  it("redirige une session absente vers la connexion", () => {
    auth.user = null;
    adminScreen();
    expect(screen.getByText("Destination connexion simulée")).toBeInTheDocument();
  });
  it("affiche le réessai et la déconnexion locale lorsque les rôles sont indisponibles", async () => {
    auth.rolesError = true;
    adminScreen();
    expect(screen.getByRole("alert")).toHaveTextContent("Vérification des accès indisponible");
    fireEvent.click(screen.getByText("Réessayer"));
    expect(retryRoles).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText("Changer de compte"));
    await waitFor(() => expect(localSignOut).toHaveBeenCalledWith({ scope: "local" }));
  });
  it("différencie le compte sans permissions d'une panne de permissions", () => {
    adminScreen();
    expect(screen.getByText("Accès en attente")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
  it("affiche les quatorze modules éditoriaux et masque le module utilisateurs", () => {
    auth.isEditor = true;
    adminScreen();
    const main = screen.getByRole("region", { name: "Contenu de l’administration" });
    expect(main).toHaveTextContent("Bienvenue dans votre espace");
    expect(main.querySelectorAll("button")).toHaveLength(14);
    expect(screen.queryByText("Utilisateurs")).not.toBeInTheDocument();
  });
  it("affiche les quinze modules à l'administrateur", () => {
    auth.isEditor = true;
    auth.isAdmin = true;
    adminScreen();
    expect(screen.getByRole("region", { name: "Contenu de l’administration" }).querySelectorAll("button")).toHaveLength(15);
    expect(screen.getAllByText("Utilisateurs").length).toBeGreaterThan(0);
  });
  it("garde le parcours existant par mot de passe", async () => {
    authScreen();
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "compte-fictif@example.invalid" } });
    fireEvent.change(screen.getByLabelText("Mot de passe"), { target: { value: "test-simule" } });
    fireEvent.click(screen.getByRole("button", { name: "Se connecter" }));
    await waitFor(() => expect(password).toHaveBeenCalledWith({ email: "compte-fictif@example.invalid", password: "test-simule" }));
    expect(await screen.findByText("Destination admin simulée")).toBeInTheDocument();
  });
  it("conserve le même fournisseur Google et la destination /admin", async () => {
    authScreen();
    fireEvent.click(screen.getByRole("button", { name: "Continuer avec Google" }));
    await waitFor(() => expect(google).toHaveBeenCalledWith("google", { redirect_uri: window.location.origin + "/admin" }));
    expect(await screen.findByText("Destination admin simulée")).toBeInTheDocument();
  });
  it("utilise Supabase natif sur la préproduction sans appeler le courtier Lovable", async () => {
    isPreview.mockReturnValue(true);
    authScreen();
    fireEvent.click(screen.getByRole("button", { name: "Continuer avec Google" }));
    await waitFor(() => expect(nativeGoogle).toHaveBeenCalledWith({ provider: "google", options: { redirectTo: window.location.origin + "/admin" } }));
    expect(google).not.toHaveBeenCalled();
    expect(screen.queryByText("Destination admin simulée")).not.toBeInTheDocument();
  });
  it("ne donne pas accès à l'administration si le fournisseur natif échoue", async () => {
    isPreview.mockReturnValue(true);
    nativeGoogle.mockResolvedValue({ data: { url: null }, error: new Error("Provider not enabled") });
    authScreen();
    fireEvent.click(screen.getByRole("button", { name: "Continuer avec Google" }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Google indisponible" })));
    expect(screen.getByRole("button", { name: "Continuer avec Google" })).toBeEnabled();
    expect(google).not.toHaveBeenCalled();
    expect(screen.queryByText("Destination admin simulée")).not.toBeInTheDocument();
  });
  it("réactive le parcours Google en cas d'erreur réseau", async () => {
    isPreview.mockReturnValue(true);
    nativeGoogle.mockRejectedValue(new Error("Réseau indisponible"));
    authScreen();
    fireEvent.click(screen.getByRole("button", { name: "Continuer avec Google" }));
    await waitFor(() => expect(toast).toHaveBeenCalled());
    expect(screen.getByRole("button", { name: "Continuer avec Google" })).toBeEnabled();
  });
  it("conserve le lien officiel de récupération sans envoyer de vrai email", async () => {
    authScreen();
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "compte-fictif@example.invalid" } });
    fireEvent.click(screen.getByRole("button", { name: "Mot de passe oublié ?" }));
    await waitFor(() => expect(reset).toHaveBeenCalledWith("compte-fictif@example.invalid", { redirectTo: "https://archidiocesedelome.tg/reinitialiser-mot-de-passe" }));
  });
});
