# Architecture
- Keep council identities, aliases, terms, memberships and provenance in a separate council domain; parish assignments are not person identities.
- Public council rendering and global search share only published term data and fall back to the original static roster until publication.
- Public council reads use owner-rights security-barrier views with explicit safe columns and published/confirmed filters; base-table RLS is editorial-only so private columns cannot leak through direct APIs.
- Council term publication uses a database function with server-side role and composition validation; draft previews are authenticated and never indexed.
- Private editorial review shares a provenance-aware validation view with administration; attachment decisions use existing verification states and never infer electoral representation from pastoral assignments.
- Council attachment references read existing parish/deanery records without mutating them; rejection and documentary validity stay in the council domain, with database guards protecting confirmed attachments.