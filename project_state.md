# LaserRaptor — project state

## What this is
Brand/mothership site for **LaserRaptor** (laserraptor.eu). Headquarters page for every product
that ships under the brand: Gavel Realty (the real website, realty.gavel.laserraptor.eu — NOT
gavelll.eu), Hardware Gavel, the dex family, Broomy (rent-llm) and government data projects.

## Current status (2026-11-21)
- Site = Next.js 16.4.2 (App Router), Tailwind v4, house synthwave skin (Audiowide/Chakra/IBM Plex,
  magenta/cyan/amber on #08060f), Coolify app `rwuixjdw41j1zgiwkngkkig3`, repo psvanzyl/laserraptor.
- Home /about /contact /products /legal hub + Ask-the-Raptor chat widget (BroomyChat → broomy.laserraptor.eu/api/demo/chat).

## Chat (Ask the Raptor) — 2026-11-21
Root cause of "nothing responds": rent-llm demo route used a PER-READ first-token timeout
(`readWithTimeout(reader, FIRST_TOKEN_MS)`), which a busy single-slot engine resets on every
`keep-alive` frame → prime() never gave up → the widget hung forever (fallback never ran).
Fixes deployed (rent-llm repo /root/projects/rent-llm/app, coolify app ogvo9qf354oyhjrhroihu2dk):
1. WALL-CLOCK first-token deadline: `tFirst=Date.now()`, `remaining=FIRST_TOKEN_MS-(now-tFirst)`,
   cancel+return null on <=0. (commit 21be1a75)
2. PRIMARY model = bonsai (gpu-02, boss's remodelled model) instead of sensei; sensei = fallback.
   (demo-limits.ts DEMO.model; route FALLBACK_MODEL default "sensei").
3. FIRST_TOKEN_MS 8000 → 20000 (gpu-02 bonsai is a slower single-slot reasoning model; commit 9f28f2ff).
4. Widget label "sensei · 262k" → "bonsai · gpu-02 · EU-hosted" (laserraptor repo).
Verified live: chat returns 200 "working"; tries bonsai first, falls back to sensei (~62ms) when
gpu-02 contended. Worst case ~24s, never hangs.
Demo-limit state file: /app/data/accounts/demo-usage.json (RENT_DATA_DIR). TIP: many test curls from
one IP exhaust the 12/day per-IP cap → reset the file to unblock. gpu-02 single-slot shared with
OpenViking (CT341 .162) → latency varies; bonsai is boss's intended primary.

## Content (2026-11-21)
- site.ts model extended: Product gains `category` ("web app" | "app" | "government") + CATEGORY_META;
  image/imageAlt fields dropped (ProductCard shows text only). PRODUCTS expanded:
  web app: Hardware Gavel, Footballdex, Rugbydex
  app: Pokédex/Carddex (Android + web)
  government: Realty (realty.gavel.laserraptor.eu), Gavel engine, Faillissementen wegvervoer
- realty/gavel hrefs updated gavelll.eu → realty.gavel.laserraptor.eu (REAL website).
- products/page groups by category; home hero copy "whole line"; ProductCard supports magenta/cyan/amber.
- NEW LOGO: raptor EYE — angular almond (magenta) + iris (cyan) + slit pupil (ink) + amber highlight
  under a gradient brow line, on #08060f rounded square. public/favicon.svg replaced.
  Email contact is info@laserraptor.eu everywhere (no hello@).

## Wait — deploy race
Triggering a Coolify deploy IMMEDIATELY after `git push` can build a STALE commit: Coolify clones
the remote per build, and if the push hasn't propagated to the mirror (git.laserraptorai.duckdns.org)
when the build runs, it silently builds the previous head. Confirm the remote has the sha first
(`git ls-remote origin | grep main`), then deploy; verify the live CONTAINER IMAGE tag = your commit
(not whether the deploy row says finished).

## To do next
- AI chat: confirm note about bonsai vs sensei latency for real users; optionally lower fallback cost.
- Consider AanZET/depot laadmonitor as IN-THE-WORKSHOP items on products page.
- Logo: also generate a full marketing/OG mustard image build from the eye mark (og.webp currently
  synthwave art; a brand eye-lockup could replace it).

## 2026-11-21 recovery (Hermes)
- laserraptor.eu went 503 after a container-swap experiment + Coolify deploy pipeline broke (git-import fails at clone for ALL commits incl. previously-good 6030878; API logs come back redacted, DB query needed).
- ROOT CAUSE of persistent 503: hand-rolled Traefik labels used ESCAPED backticks (Host(\\`host\\`)) -> Traefik silently ignored them -> no router. Container served 200 on 3000 but proxy had no route.
- FIX: recreated container rwuixjdw41j1zgiwkngkkig3-20261121T173521 from image :f076396bc... with a CLEAN label file (real backticks, --label-file, -e basics, --restart unless-stopped --network coolify). Site now HTTP 200 on /, /products, /contact, /favicon.svg.
- Current live container runs commit f076396 (logo commit): header shows raptor-eye mark (64 viewBox), LASERRAPTOR split wordmark, products grouped into Web apps / Mobile apps / Government data projects, no gavelll refs, info@laserraptor.eu throughout. Full content + logo LIVE.
- Deploy pipeline itself is STILL broken (managed deploys fail at git import). Recovery via hand-run container is a stopgap; a proper Coolify-managed redeploy (or fixing the clone/credential injection) is the open follow-up. Container may be overwritten by a Coolify restart.
- Chat (Ask the Raptor on broomy) remains verified live: bonsai primary + sensei fallback, HTTP 200 "working".

## 2026-11-21 20:50 — MANAGED DEPLOY PIPELINE FIXED
Root cause found at last: corrupt encrypted column on Coolify app 70. applications.git_https_password was empty-but-non-NULL; Laravel tries to decrypt it during generateGitImportCommands() -> gitHttpsCredentialConfigOption() -> usesGitHttpsCredential(), throws DecryptException 'The payload is invalid', aborting every managed deploy at the git-import step. All earlier theories (Public-GitHub source mangling the URL, Gitea URL form) were red herrings. FIX: update applications set git_https_password=null, git_https_username=null where uuid='rwuixjdw41j1zgiwkngkkig3'.
VERIFIED: managed deploy 1vn1fkskp50jza1jregrzvgp finished on commit f076396 (logo), built image rwuixjdw41j1zgiwkngkkig3:f076396..., ran container rwuixjdw41j1zgiwkngkkig3-20261121T205021. Live checks all 200 (home/products/contact/favicon), logo eye present, no lightning, no gavelll refs, info@laserraptor.eu present. Pipeline green. Manual container 173521 retired.
Current app 70 state: source_type/source_id null, git_repository=Gitea URL, branch main, commit HEAD, git_https_user/pass null.

## 2026-11-22 — Portfolio reorganised into clusters
- Replaced the fragmented 7-card category view (Web apps / Mobile apps / Government data projects) with 3 cluster cards: Wego, Gavel, Dex.
- Faillissementen wegvervoer is no longer a standalone laserraptor card linking to the duckdns URL; it now lives inside the Wego cluster as a project (linking to wegoze.duckdns.org/dashboards/faillimpsementen/).
- Each cluster card lists its projects with links, showing the full family (Wego: 8 projects, Gavel: 3, Dex: 3).
- Commit 3d7a7cb, deployed container ...:3d7a7cb, verified live (home + products + contact).

## 2026-12-04 — header mark v3 (Laser-Cut)
Header logo replaced: raptor eye close to the word, horizontal laser beam cutting a gap through
every glyph, wordmark keeps the site chrome gradient. Rendered from the house-style geometry by
src/components/Lockup.tsx (generated by laserraptor-housestyle/proposals/_markv3/site_lockup.py —
regenerate it, do not hand-edit). Old markup: /mark.svg 24px + a separate .chrome text span.
Deployed: commit 96eac1d, Gitea push + Coolify deploy (the Gitea Action did NOT fire on its own;
the deploy was triggered through the Coolify API with force=true). Live check passed on / and
/products at 1440 and 390 px.
