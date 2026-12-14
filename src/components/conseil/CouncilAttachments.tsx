import { ChevronDown, ShieldCheck } from 'lucide-react';
import { attachmentStatus, duplicatesText, memberStructures, pastoralRoleLabel, structureKindLabel } from '@/lib/conseilDisplay';
import type { CouncilStructure } from '@/lib/conseil';

const StatusChip = ({ structure }: { structure: CouncilStructure }) => {
  const status = attachmentStatus(structure);
  const className =
    status === 'Confirmé'
      ? 'border-gold-light bg-secondary text-gold-dark'
      : status === 'À confirmer'
        ? 'border-dashed border-gold-dark/50 text-gold-dark'
        : 'border-border bg-muted text-muted-foreground';
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${className}`}>
      {status === 'Confirmé' && <ShieldCheck className="h-3 w-3" />}
      {status === 'À confirmer' ? 'À confirmer — proposition' : status}
    </span>
  );
};

const AttachmentBlock = ({ structure, admin, hideKind, publicView, decreeFunction }: { structure: CouncilStructure; admin: boolean; hideKind: boolean; publicView: boolean; decreeFunction?: string | null }) => {
  const role = pastoralRoleLabel(structure.pastoral_role);
  const repeated = !admin && duplicatesText(role, decreeFunction);
  return (
    <div className="space-y-1 break-words">
      {!hideKind && <p className="text-[11px] uppercase tracking-wider text-gold-dark">{structureKindLabel(structure.kind)}</p>}
      {structure.doyenne && <p className="text-xs text-muted-foreground">{structure.doyenne}</p>}
      <p className="font-serif text-base leading-snug text-primary">{structure.label}</p>
      {role && !repeated && <p className="text-sm text-muted-foreground">{role}</p>}
      {structure.validity_label && <p className="text-xs text-muted-foreground">{(admin || !publicView) && 'Période attestée : '}{structure.validity_label}</p>}
      {admin && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <StatusChip structure={structure} />
          {structure.notes && <p className="text-xs border-l-2 border-gold-light pl-2 text-muted-foreground">{structure.notes}</p>}
        </div>
      )}
    </div>
  );
};

// Rattachements d'un membre : le principal est visible immédiatement, les autres
// restent consultables sans alourdir la liste.
export function CouncilAttachments({
  rows,
  participationId,
  admin = false,
  omitParishLabel = false,
  decreeFunction,
}: {
  rows: CouncilStructure[];
  participationId: string;
  admin?: boolean;
  omitParishLabel?: boolean;
  decreeFunction?: string | null;
}) {
  const attachments = memberStructures(rows, participationId);
  if (!admin && omitParishLabel) {
    const priority = (s: CouncilStructure) => s.kind === 'paroisse' && s.pastoral_role === 'Curé doyen' ? 0 : 1;
    attachments.sort((a, b) => priority(a) - priority(b));
  }
  if (!attachments.length) return null;
  const [primary, ...rest] = attachments;
  // Le titre du groupe annonce déjà la communauté : la nature n'est pas répétée
  // dans la présentation publique, mais reste visible dans l'administration.
  const community = attachments.every(s => s.kind === 'institut');
  const hideKind = (s: CouncilStructure) => !admin && (community || (omitParishLabel && s.kind === 'paroisse'));
  return (
    <div className="space-y-3">
      <AttachmentBlock publicView={omitParishLabel} structure={primary} admin={admin} hideKind={hideKind(primary)} decreeFunction={decreeFunction} />
      {rest.length > 0 && (
        <details className="group border-t border-border pt-2">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-semibold text-gold-dark">
            <ChevronDown className="h-3 w-3 transition-transform group-open:rotate-180" />
            {omitParishLabel && !admin ? 'Autres responsabilités et affiliations' :
              <>Voir {rest.length} {rest.length > 1 ? 'autres rattachements' : 'autre rattachement'}</>}
          </summary>
          <div className="mt-3 space-y-3 border-l border-gold-light pl-3">
            {rest.map(s => (
              <AttachmentBlock publicView={omitParishLabel} key={s.id} structure={s} admin={admin} hideKind={hideKind(s)} decreeFunction={decreeFunction} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
