# Architecture
- Keep council identities, aliases, terms, memberships and provenance in a separate council domain; parish assignments are not person identities.
- Public council rendering and global search share only published term data and fall back to the original static roster until publication.
- Council term publication uses a database function with server-side role and composition validation; draft previews are authenticated and never indexed.