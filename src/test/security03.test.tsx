import { it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act, cleanup } from "@testing-library/react";
import { renderRichText } from "@/lib/richText";
import { AuthProvider, useAuth } from "@/hooks/useAuth";

type Session = { user: { id:string } } | null;
let notify: (event:string, session:Session) => void;
const { read } = vi.hoisted(() => ({ read:vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: { onAuthStateChange: (cb:typeof notify) => {
      notify=cb;
      return {data:{subscription:{unsubscribe:vi.fn()}}};
    }},
    from: () => ({select:()=>({eq:read})}),
  }
}));
function Status() {
  const {isAdmin,loading} = useAuth();
  return <span>{loading ? "attente" : isAdmin ? "admin" : "sans droits"}</span>;
}
beforeEach(()=>{ vi.useFakeTimers(); });
afterEach(()=>{cleanup();vi.useRealTimers();vi.resetAllMocks();});
it("ignore les droits tardifs d’une session fermée",async()=>{
  let resolve!: (data:unknown)=>void;
  read.mockReturnValueOnce(new Promise(r=>{resolve=r;}));
  const ui=render(<AuthProvider><Status/></AuthProvider>);
  act(()=>notify("INITIAL_SESSION",{user:{id:"a"}}));
  act(()=>vi.runOnlyPendingTimers());
  act(()=>notify("SIGNED_OUT",null));
  await act(async()=>resolve({data:[{role:"admin"}]}));
  expect(ui.container.textContent).toBe("sans droits");
});
it("retire les droits au changement de compte et refuse les erreurs",async()=>{
  read.mockResolvedValueOnce({data:[{role:"admin"}]}).mockRejectedValueOnce(new Error());
  const ui=render(<AuthProvider><Status/></AuthProvider>);
  act(()=>notify("INITIAL_SESSION",{user:{id:"a"}}));
  await act(async()=>{await vi.runOnlyPendingTimersAsync();});
  expect(ui.container.textContent).toBe("admin");
  act(()=>notify("SIGNED_IN",{user:{id:"b"}}));
  expect(ui.container.textContent).toBe("attente");
  await act(async()=>{await vi.runOnlyPendingTimersAsync();});
  expect(ui.container.textContent).toBe("sans droits");
});
it("conserve les liens usuels et affiche le texte seul pour un protocole non admis",()=>{
  const ui=render(<>{renderRichText("[Page](/paroisses) [Mail](mailto:test@example.org) [Fichier](file:///test)")}</>);
  expect(ui.container.querySelectorAll("a")).toHaveLength(2);
  expect(ui.container.textContent).toContain("Fichier");
});
