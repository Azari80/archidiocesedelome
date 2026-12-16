import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { ArticlesAdmin } from "@/components/admin/ArticlesAdmin";
import { UsersAdmin } from "@/components/admin/UsersAdmin";
import { ArchbishopPostsAdmin } from "@/components/admin/ArchbishopPostsAdmin";
import { NominationsAdmin } from "@/components/admin/NominationsAdmin";

const { from, toast, auth, listArticles, listProfiles, listRoles, insert, update, remove, result, eq, selectMutation } = vi.hoisted(() => {
  const result = vi.fn();
  const selectMutation = vi.fn(() => ({ single: result }));
  const eq = vi.fn();
  eq.mockImplementation(() => ({ eq, select: selectMutation }));
  return {
    from: vi.fn(), toast: vi.fn(), auth: { user: { id: "admin-local" }, isAdmin: true },
    listArticles: vi.fn(), listProfiles: vi.fn(), listRoles: vi.fn(),
    insert: vi.fn(), update: vi.fn(), remove: vi.fn(), result, eq, selectMutation,
  };
});
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from } }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => auth }));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast }) }));
vi.mock("@/hooks/useCategories", () => ({ useCategories: () => ({ categories: [] }) }));
vi.mock("@/components/admin/ImageUploader", () => ({ ImageUploader: () => null }));
vi.mock("@/components/admin/PdfUploader", () => ({ PdfUploader: () => null }));
vi.mock("@/components/admin/RichTextEditor", () => ({ RichTextEditor: () => null }));
const article = { id: "test-article", title: "Article fictif", slug: "article-fictif", content: "", excerpt: null, category: null, cover_image_url: null, status: "published", published_at: "2026-12-19T09:00:00Z" };
const profiles = [{ user_id: "admin-local", display_name: "Admin fictif" }, { user_id: "editor-local", display_name: "Éditeur fictif" }];
const roles = [{ user_id: "admin-local", role: "admin" }, { user_id: "editor-local", role: "editor" }];

beforeEach(() => {
  auth.isAdmin = true;
  listArticles.mockResolvedValue({ data: [article], error: null });
  listProfiles.mockResolvedValue({ data: profiles, error: null });
  listRoles.mockResolvedValue({ data: roles, error: null });
  result.mockResolvedValue({ data: { id: article.id }, error: null });
  selectMutation.mockReturnValue({ single: result });
  eq.mockImplementation(() => ({ eq, select: selectMutation }));
  insert.mockImplementation(() => ({ select: selectMutation, then: (resolve: (value: unknown) => unknown) => Promise.resolve({ error: null }).then(resolve) }));
  update.mockReturnValue({ eq });
  remove.mockReturnValue({ eq });
  from.mockImplementation((table: string) => {
    if (table === "profiles") return { select: listProfiles };
    if (table === "user_roles") return { select: listRoles, insert, delete: remove };
    if (table === "articles") return { select: () => ({ order: listArticles }), insert, update, delete: remove };
    if (table === "archbishop_posts") return { select: () => ({ order: () => Promise.resolve({ data: [] }) }), insert };
    if (table === "nominations") return { select: () => ({ order: () => ({ order: () => Promise.resolve({ data: [] }) }) }), insert };
    throw new Error("Table non simulée : " + table);
  });
  vi.spyOn(window, "confirm").mockReturnValue(true);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.resetAllMocks(); });

describe("Mission 08 — actions d'administration simulées", () => {
  it("bloque la création lorsque le chargement des articles échoue puis réautorise après réessai", async () => {
    listArticles.mockResolvedValueOnce({ data: null, error: { message: "réseau" } });
    render(<ArticlesAdmin />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Impossible de charger");
    expect(screen.getByRole("button", { name: "Nouvel article" })).toBeDisabled();
    fireEvent.click(screen.getByText("Réessayer"));
    expect(await screen.findByText(article.title)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Nouvel article" })).toBeEnabled();
  });
  it("conserve un article programmé en brouillon quand l'éditeur le demande", async () => {
    render(<ArticlesAdmin />);
    await screen.findByText(article.title);
    fireEvent.click(screen.getByRole("button", { name: "Modifier l’article" }));
    fireEvent.change(screen.getByLabelText("Statut"), { target: { value: "draft" } });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer" }));
    await waitFor(() => expect(update).toHaveBeenCalledWith(expect.objectContaining({ status: "draft", published_at: null })));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
  it("ne soumet qu'une seule sauvegarde à la fois et conserve le formulaire si le serveur refuse", async () => {
    let finish!: (value: unknown) => void;
    result.mockReturnValueOnce(new Promise(resolve => { finish = resolve; }));
    render(<ArticlesAdmin />);
    await screen.findByText(article.title);
    fireEvent.click(screen.getByRole("button", { name: "Modifier l’article" }));
    fireEvent.change(screen.getByLabelText("Titre"), { target: { value: "Titre conservé" } });
    const save = screen.getByRole("button", { name: "Enregistrer" });
    fireEvent.click(save);
    fireEvent.click(save);
    expect(update).toHaveBeenCalledTimes(1);
    await act(async () => finish({ data: null, error: { message: "permission refusée" } }));
    expect(screen.getByLabelText("Titre")).toHaveValue("Titre conservé");
    expect(screen.getByRole("button", { name: "Enregistrer" })).toBeEnabled();
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Enregistrement impossible" }));
  });
  it("n'affiche pas la commande de suppression à un éditeur non administrateur", async () => {
    auth.isAdmin = false;
    render(<ArticlesAdmin />);
    await screen.findByText(article.title);
    expect(screen.queryByRole("button", { name: "Supprimer l’article" })).not.toBeInTheDocument();
    expect(remove).not.toHaveBeenCalled();
  });
  it("ne confirme pas une suppression sans ligne effectivement supprimée", async () => {
    result.mockResolvedValueOnce({ data: null, error: { message: "aucune ligne" } });
    render(<ArticlesAdmin />);
    await screen.findByText(article.title);
    fireEvent.click(screen.getByRole("button", { name: "Supprimer l’article" }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Suppression impossible" })));
    expect(screen.getByText(article.title)).toBeInTheDocument();
  });
  it("ne propose aucune modification d'un rôle lorsque la liste n'est pas complète", async () => {
    listRoles.mockResolvedValueOnce({ data: null, error: { message: "réseau" } });
    render(<UsersAdmin />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Impossible de vérifier");
    expect(screen.queryByText("Retirer admin")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Réessayer"));
    expect(await screen.findByText("Admin fictif")).toBeInTheDocument();
  });
  it("protège le propre rôle admin et demande confirmation avant d'attribuer un autre rôle", async () => {
    render(<UsersAdmin />);
    await screen.findByText("Admin fictif");
    expect(screen.getByRole("button", { name: "Retirer admin" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Retirer admin" }));
    expect(remove).not.toHaveBeenCalled();
    vi.mocked(window.confirm).mockReturnValueOnce(false);
    fireEvent.click(screen.getByRole("button", { name: "Admin" }));
    expect(insert).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Admin" }));
    await waitFor(() => expect(insert).toHaveBeenCalledWith({ user_id: "editor-local", role: "admin" }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith({ title: "Rôle mis à jour" }));
  });
  it.each([
    [ArchbishopPostsAdmin, "Nouveau contenu"],
    [NominationsAdmin, "Nouvelle nomination"],
  ] as const)("respecte également le brouillon dans %s", async (Component, label) => {
    render(<Component />);
    await waitFor(() => expect(screen.getByRole("button", { name: label })).toBeEnabled());
    fireEvent.click(screen.getByRole("button", { name: label }));
    const dialog = screen.getByRole("dialog");
    fireEvent.change(within(dialog).getByLabelText("Titre"), { target: { value: "Contenu fictif" } });
    fireEvent.change(within(dialog).getByLabelText(/Date.*publication/), { target: { value: "2026-12-19T09:00" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Enregistrer" }));
    await waitFor(() => expect(insert).toHaveBeenCalledWith(expect.objectContaining({ status: "draft", published_at: null })));
  });
});
