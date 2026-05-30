CREATE TABLE public.prise_possession_etapes (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  time_label text,
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'upcoming',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT ON public.prise_possession_etapes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.prise_possession_etapes TO authenticated;
GRANT ALL ON public.prise_possession_etapes TO service_role;

ALTER TABLE public.prise_possession_etapes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Étapes visibles par tous"
ON public.prise_possession_etapes
FOR SELECT
USING (true);

CREATE POLICY "Éditeurs créent les étapes"
ON public.prise_possession_etapes
FOR INSERT
WITH CHECK (private.can_edit(auth.uid()));

CREATE POLICY "Éditeurs modifient les étapes"
ON public.prise_possession_etapes
FOR UPDATE
USING (private.can_edit(auth.uid()));

CREATE POLICY "Admins suppriment les étapes"
ON public.prise_possession_etapes
FOR DELETE
USING (private.has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_prise_possession_etapes_updated_at
BEFORE UPDATE ON public.prise_possession_etapes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.prise_possession_etapes (time_label, title, description, status, display_order) VALUES
('08h00', 'Accueil des fidèles et des délégations', 'Installation des invités, autorités civiles, religieuses et diocésaines.', 'upcoming', 1),
('08h45', 'Procession d''entrée', 'Entrée solennelle des évêques, prêtres, religieux et religieuses.', 'upcoming', 2),
('09h00', 'Début de la célébration eucharistique', 'Ouverture officielle de la cérémonie de prise de possession canonique.', 'upcoming', 3),
(NULL, 'Lecture de la Bulle pontificale', 'Présentation officielle de la nomination de Mgr Isaac Jogues Kodjo Agbéménya Gaglo par le Saint-Père Léon XIV.', 'upcoming', 4),
(NULL, 'Installation à la Cathèdre', 'Le représentant du Saint-Siège introduit le nouvel Archevêque dans sa cathédrale et lui remet les insignes de sa charge pastorale.', 'upcoming', 5),
(NULL, 'Profession d''obéissance', 'Les prêtres, religieux, religieuses, catéchistes et agents pastoraux manifestent leur communion avec le nouvel Archevêque.', 'upcoming', 6),
(NULL, 'Liturgie eucharistique', 'Prière universelle, liturgie eucharistique et communion.', 'upcoming', 7),
(NULL, 'Signature du procès-verbal canonique', 'Acte officiel constatant la prise de possession du siège archiépiscopal.', 'upcoming', 8),
(NULL, 'Message pastoral de Mgr Gaglo', 'Première adresse officielle à l''Église-Famille de Dieu à Lomé.', 'upcoming', 9),
(NULL, 'Bénédiction finale', 'Envoi en mission du peuple de Dieu.', 'upcoming', 10);