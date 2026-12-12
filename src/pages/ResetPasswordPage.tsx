import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle2 } from "lucide-react";
import armoiries from "@/assets/armoiries-gaglo.webp";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [pwd, setPwd] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((e, s) => {
      if (s && (e === "PASSWORD_RECOVERY" || e === "SIGNED_IN" || e === "INITIAL_SESSION")) setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => { if (data.session) setReady(true); });
    return () => sub.subscription.unsubscribe();
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwd.length < 8) return toast({ title: "Mot de passe trop court", description: "8 caractères minimum.", variant: "destructive" });
    if (pwd !== pwd2) return toast({ title: "Les mots de passe ne correspondent pas", variant: "destructive" });
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pwd });
    setBusy(false);
    if (error) return toast({ title: "Échec", description: error.message, variant: "destructive" });
    setDone(true);
    toast({ title: "Mot de passe enregistré", description: "Vous pouvez accéder à l'administration." });
    setTimeout(() => navigate("/admin"), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ivory via-background to-secondary flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="flex flex-col items-center gap-3 mb-8">
          <img src={armoiries} alt="Armoiries Archidiocèse de Lomé" className="w-20 h-20 object-contain" />
          <h1 className="font-serif text-2xl font-bold text-navy-dark">Définir votre mot de passe</h1>
        </Link>
        <div className="bg-card border border-border rounded-lg shadow-xl p-8">
          {done ? (
            <div className="text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-accent mx-auto" />
              <p className="font-medium">Votre mot de passe a bien été modifié.</p>
              <p className="text-sm text-muted-foreground">Redirection vers l'administration…</p>
            </div>
          ) : !ready ? (
            <p className="text-sm text-muted-foreground text-center">
              Lien invalide ou expiré. Demandez un nouveau lien depuis la page <Link to="/auth" className="underline">de connexion</Link>.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div><Label htmlFor="p1">Nouveau mot de passe</Label><Input id="p1" type="password" minLength={8} required value={pwd} onChange={(e) => setPwd(e.target.value)} /></div>
              <div><Label htmlFor="p2">Confirmer</Label><Input id="p2" type="password" minLength={8} required value={pwd2} onChange={(e) => setPwd2(e.target.value)} /></div>
              <Button type="submit" className="w-full" disabled={busy}>{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : "Enregistrer"}</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
