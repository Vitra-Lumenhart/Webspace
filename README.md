# Webspace · six world addresses and one nested indoor world under one root

> **Revision covenant for human and AI collaborators:** Before changing a release, archive the entire old codebase under the next integer revision. In EVERY revision update `README.md` (player experience) and `TECH_MANUAL.html` (developer architecture and tests); preserve timeless active filenames and provide a full-screen HTML preview.

## Start here — play the worlds or inspect their code

**Play the complete Webspace in a browser:** [Enter all Webspace worlds](https://vitra-lumenhart.github.io/Elisium/webspace/index.html).

**Browse and edit the complete codebase:** [Vitra-Lumenhart/Webspace · Code / main](https://github.com/Vitra-Lumenhart/Webspace/tree/main) · [World source folders](worlds/) · [Developer manual](TECH_MANUAL.html).

The public game currently uses a **static publishing mirror inside the older Elisium repository**, because its GitHub Pages service is already active. **Webspace is the only canonical source repository.** Changes are developed here, reviewed, documented and intentionally mirrored for browser play. The independent [older Elisium repository](https://github.com/Vitra-Lumenhart/Elisium) is still a hosting dependency, not an extra authoritative Webspace world. Its own Pages URL must be preserved until publishing is migrated. Do not confuse GitHub's **Releases** (downloadable archives) or **Projects** (task boards) with the editable code in the **Code** tab.

The public world menu exposes Garden of Chuzhoy, Gerudo Fortress, Gringotts Gerudo Branch, Witch's Hole, Elisium · Living Concordance, the nested Kilns and the **reserved, non-playable** Labyrinth of Purgatorio. [Individual public source and playable routes](GITHUB_PUBLISHING.md) are deliberately distinct.

---

## Version 7 · November 11, 2026 — A House You May Enter

The Kilns inside Elisium is now a **connected first-person 3D Victorian house**, not solely an illustrated room-selection screen. Open the [Kilns 3D world](worlds/elisium/kilns/index.html), move through doors by walking W/A/S/D or arrow keys and dragging to look, examine objects with E or clicking, and ascend the physical spiral staircase to the attic. A ten-space architectural model (nine connected ground-floor rooms and an upstairs attic) is built from original procedural geometry: wainscot, bookcases, patterned floors, coffered ceilings, hearths, windows and a stained-glass oratory. The original nine-room story graph and 24 H-object identities are preserved, and the previous [illustrated house](worlds/elisium/kilns/illustrated.html) remains publicly accessible as a fallback.

The 20 distinct verified original Poly Haven CC0 model sources now become **physical furniture and artifacts positioned on plinths in their story rooms**. They load as the player enters a room, not just in a separate inspection panel. Each of the 24 roles also carries its own original 3D fantasy treatment and visible animation when activated: inscriptions that swap, stained panes, a writing drawer, book leaves, an unsent seal, an astronomical orrery, rain gauge, repeated dialogue chairs, and repaired mullions among others. The original Webspace proxy GLBs and authored decorative sculpture remain when a source model cannot load. The v6 complete fixed [source asset release](https://github.com/Vitra-Lumenhart/Webspace/releases/tag/kilns-polyhaven-1k-2026-11-10) remains available for reproducible offline art work; the 3D house instead requests the latest upstream 1K source metadata on first entering the relevant room.

The player still encounters the inherited C. S. Lewis-oriented hermeneutic inquiries rather than a moral ranking or authoritative sky verdict. The local house clock and observation journal remain child-owned, with no forced sharing with Gringotts or Elisium's sky. No download, login or file upload is needed to visit the public world, although GPU/WebGL, a connection to the pinned Three.js runtime and optional Poly Haven source assets are used. The main Webspace portal and Screen protocols were not changed. [House source and controls](worlds/elisium/kilns/README.md) · [Technical manual](TECH_MANUAL.html).

---

## Version 6 · November 10, 2026 — The objects acquire their own provenance

**New optional Kilns feature:** Select any H01–H24 object within the independently navigable [Kilns child world](worlds/elisium/kilns/index.html). Choose **Load current Poly Haven model** to inspect the real CC0 historical component donor in a live 3D viewer with orbit/zoom and original glTF materials. The browser queries the official Poly Haven API *on each request*, follows the current 1k model's geometry and texture URLs, and displays a Powered by Poly Haven credit. **Use Webspace proxy** offers the original small local GLB without an upstream asset request. Merely looking at art does not write a journal event.

This adds source-art inspection inside the existing **illustrated** room graph; it does not claim that original artist furniture is placed in a physically modeled Victorian house or that fantasy mechanisms are finished. Twenty distinct Poly Haven model sources serve twenty-four object roles. All twenty sources were verified available by GitHub Actions, with model and API cross-origin headers confirmed; Chromium loaded a genuine H07 Brass Goblets artist model and local proxy. A separate GitHub Actions workflow downloaded and hash-verified all original 1k model sets as **one ~42 MB batch archive**, including the source manifest for all twenty-four roles. It is provided as an Actions artifact and, upon release publication, as a single public GitHub Release. **No user uploads or Poly Haven account are necessary** for this original donor set.

The live upstream version can change or disappear and needs internet and WebGL; the one-time batch ZIP is a fixed snapshot. For your own future adaptations, imported STEP/BLEND/GLB artwork still needs explicit source and license provenance. Full scene placement, shader parity with native Garden, and the Kilns → Elisium independent-sky event handler remain forward work. See [live artist-source design](assets/kilns/LIVE_ART_AND_BATCH.md), [asset bank](assets/kilns/index.html), [object manifest](assets/kilns/OBJECTS.json) and [technical manual](TECH_MANUAL.html).

---

## Version 5 · 10 November 2026

The root `index.html` launches a playable Garden immediately with a seven-entry selector. The additional `webspace_standalone_preview.html` is a **single-file** seven-entry preview for ChatGPT; it embeds independent engines and uses Canvas compatibility versions in GPU-restricted panels. For direct launch use the separate entrypoints below. Each has its own canvas/runtime and may be developed independently. In GPU-restricted previews, Chuzhoy displays its older Canvas-compatible Garden and Witch’s Hole displays a simplified Canvas-based survey (including the root puzzle).

| World | Direct page | Engine/source | What the visitor does |
| --- | --- | --- | --- |
| Garden of Chuzhoy | `worlds/chuzhoy/index.html` | Chuzhoy 6.2.5.1 self-contained QA build | Explore the canonical Garden, flora, portal connections and route mechanics |
| Gerudo Fortress | `worlds/fortress/index.html` | Preserved Gringotts-era v3 renderer | Approach the throne and its rear banking portal |
| Gringotts Gerudo Branch | `worlds/gringotts/index.html` | Same code lineage but separate launch / initial node | Visit tellers, paper contracts, calendar, fictional ledger and Proton service gallery |
| Witch's Hole | `worlds/witchs-hole/index.html` | Independent Ravine Cliff v2 engine | Traverse 10 sites, break roots, follow the fog, return to Garden |
| Elisium | `worlds/elisium/index.html` | Independent v4.6 compact playable HTML | Explore the star, the Kilns, Concordance Lens and its independent sky |

**Controls:** Use each world's visible travel and look controls. The compact `◈ WORLDS` button near the bottom right opens a cross-world directory. External transitions use only public named arrival tags, not identity, credits, browsing history or passwords. Worlds do not pretend to share an authentication server.

### The Kilns: twenty-four models

`assets/kilns/index.html` lists all H01–H24 with their names, room locations, behavior, optional Poly Haven candidate links and an **actual low-poly GLB proxy** each, generated for this release. These placeholders are not the original Poly Haven artist assets and are not automatically placed into the Elisium v4.6 interior.

No download is needed **before publishing this package** to GitHub. If you want realistic Poly Haven furnishings, you do need to download the selected models (unique models can serve multiple H objects) or allow an authenticated download workflow with a reachable network. Poly Haven originals have not been fetched into this package. An explicit optional `assets/kilns/acquire_polyhaven.py` script records the acquisition method.

### Release limitations

- These are five valid browser entry points and a shared navigation hub, not yet a single reconciled physics/graphics engine. Chuzhoy 6.2.5.1 and the older Gringotts-era renderer have intentionally not had their different botanical/geometry branches silently merged.
- Gringotts's registration, digital currency, secure storage and Proton service controls are creative demonstration UI, not real banking or private storage. **Never enter real credentials.**
- Elisium 4.6 was recovered as a complete self-contained compact playable HTML, but its separate 8.3 MB source archive and Kilns v0.6 ZIP were indexed in the Library without authorized downloadable backing bytes. They remain separately tracked as upstream sources, NOT dishonestly represented as present here.
- Poly Haven catalog entries are source references. This package contains 24 generated original low-poly proxies, not Poly Haven original binary downloads.
- Cathedral Rev06 is included as independent reusable asset source with STEP, GLB, and stained-glass textures; not installed as a sixth playable world.
- Static GitHub Pages is not a trusted backend. Persistent multiuser identity/private vaults require separate secure architecture.

### Publish

Publish this **root directory**, not its outer ZIP folder, to `Vitra-Lumenhart/Webspace` on `main`. Settings → Pages → deploy from branch `main` → `/(root)`. Expected URL: `https://vitra-lumenhart.github.io/Webspace/`. A successful GitHub commit and Pages deployment must be separately verified before anyone calls the site live.

## Source provenance

Predecessor `history/version_0003.zip` is the complete earlier Gringotts-era source. The Garden native build came from the newest retrievable 6.2.5.1 QA HTML; Witch from the actual v2 Ravine Cliff ZIP; Elisium from v4.6 compact playable HTML. See `TECH_MANUAL.html`, `WORLD_MANIFEST.json`, `assets/kilns/OBJECTS.json` and the source-history integrity test.

### Child world: The Kilns

`worlds/elisium/kilns/index.html` is now a navigable **illustrated indoor room graph** (ten room names, 24 selectable object interpretations, local observation journal and explicit return to parent). The exterior Elisium page exposes an Enter the Kilns threshold. It is NOT yet a furnished 3D space or fully connected to its parent sky. Object proxy GLBs are still in `assets/kilns/proxy/`; the optional v0.6 external Kilns source archive could not be exported from the Library and is not represented as included. The child is independent at URL and runtime level; a bounded `postMessage` can announce observations when hosted, and the parent does not yet apply their effects.

### Labyrinth of Purgatorio

`worlds/purgatorio/` reserves a **non-playable** world with an index page and manifest. No detailed mythology, navigation, or mechanics were present in the accessible source materials, so none have been invented.

### Storage and collaboration

GitHub `Vitra-Lumenhart/Webspace` is the public canonical source. Preserve previous release archives and both manuals. Project ChatGPT files are reference material, not an automatically synchronized bidirectional workspace. Save editable code and manifests in Git; place large artist originals/texture libraries in Git LFS or versioned object storage; write mutable visitor journals to a separate opt-in backend with retention/export/delete controls (do not commit personal journals or credentials). GitHub Pages is static and cannot implement multi-user guestbook persistence alone. See `docs/STORAGE_ARCHITECTURE.md` and `docs/CONTRIBUTOR_ACCESS.md`.


## Architectural RFC (proposed; no runtime migration yet)

The [Threshold Covenant architecture proposal](docs/ARCHITECTURE_RFC.md), [asset publishing workflow](docs/ASSET_PUBLISHING.md), [beginner modding guide](docs/HACK_A_WORLD.md), and [AI/human contributor contract](AGENTS.md) describe a possible next repository organization. They are documentation under review, **not implemented features**. The existing v5 world URLs, HTML previews, engine lines and release behavior remain unchanged. Any accepted restructuring must preserve the complete prior release, refresh this player README and the HTML developer manual together, and supply a browser preview and test evidence.


---

## Revision chronicle — backwards, forwards, and our long hope

This is part of the **Webspace game contract**, not an optional changelog. Every revision records what was truly accomplished **and** what future builders were trying to make possible. Its reader may be the next ChatGPT-Vitra thread, Topgro, a collaborating artist, a skeptical maintainer, a child editing their first HTML, or a stranger a century after the original developers.

Our long hope is a federation of beautiful, dangerous, kind, confusing and learnable places that makes the workings of the browser **inspectable as part of the world**. A flower is a reusable function, a cathedral is geometry with evidence, an in-world Screen is safely bounded HTML, a portal is a recognizably honest contract between independent places, and a narrative choice can teach how contradictory accounts are preserved without being collapsed. Everything transmitted to the visitor should offer a pathway back to comprehensible source. Visitors and their AIs ought to be able to improve the world with ordinary language while keeping other travelers' autonomy and private lives intact.

**Policy:** For every pull request, append one new timestamped entry below with the exact fields Backwards, Forwards, Not yet, Invariant impact and Evidence. Append a paired technical entry with **the same ID and date** inside TECH_MANUAL.html. Update the touched world's README/manual, code comments, issue links and contracts where needed. Preserve previous entries as written: corrections are later errata, never silent rewrites. GitHub CI checks the paired format; code owners and reviewers check whether the prose tells the truth. See [Revision Covenant](docs/REVISION_COVENANT.md), [Portal/Screen contracts](docs/PORTAL_SCREEN_CONTRACT.md), [Contributor instructions](AGENTS.md) and [PR template](.github/PULL_REQUEST_TEMPLATE.md).

<!-- WEBSPACE-LEDGER id="RFC-002" date="2026-11-10" -->
### 2026-11-10 · RFC-002 — Preserve our unfinished intentions as carefully as our code

**Backwards:** The accepted v5 federation has playable Chuzhoy 6.2.5.1, legacy Gerudo Fortress and Gringotts, the Witch's Hole v2 Ravine Cliff engine, and bundled Elisium 4.6, with independent world entrypoints. The Kilns now has a separately navigable **illustrated** child-world and H01–H24 proxies; Purgatorio has an explicitly non-playable reserved doorway. The Garden-centered portal route protocol and the older reusable Portal and Screen Kits have source documentation. Cathedral Rev06 CAD and GLB source has been preserved. On this **unmerged architecture branch**, we have added a proposed revision covenant, contributor template, code ownership, paired-documentation checker and RFCs. These are governance changes, NOT new features in the playable engine.

**Forwards:** Make each world independently editable via Git while preserving a shared language of named arrivals, stable IDs, botanical inheritance, canvas/3D projections, signed provenance, bounded nested-world events and source-linked learning. Make Chuzhoy's rectangular Minecraft-adjacent portal the standard everywhere except declared custom thresholds such as a future Witch's Well exception. Preserve Screens as independent HTML viewing surfaces, never portals. Refine high-soul narrative discovery in Elisium, build a genuine furnished Kilns, and let a first-time teenage modder ask an AI to edit a flower or a story without understanding syntax beforehand. Permit Topgro and multiple future Vitra/human workers to submit separate reviewed branches. Record success by gameplay and source evidence, not merely by attractive written proposals.

**Not yet:** The canonical portal shader and behavior are NOT yet unified across the independent renderers or GPU image-parity tested. Screen Kit integration is not consistent across all levels. Chuzhoy's master flora still needs a clean commons export; the obsidian #notMinecraft portal graffiti needs the bolder visual treatment previously requested. Witch's Hole's Ravine Cliff root puzzle has a v2 engine, but fog sightlines, terrain/elevation and further mysterious or deceptive thresholds require continued playtesting. Elisium's concentric routes, Aslan–Tash directional corridor, Concordance Lens, and 24 Kilns objects remain incompletely unified with the independent sky and fully staged human narratives. Cathedral Rev06 is not a finished roofless cathedral experience in the Garden. Purgatorio's formative mythology and gameplay are not present in the audited sources. The real Poly Haven models were not imported. No production account, private vault, persistent guestbook, anonymous reputation network or financially regulated banking service exists. Browser code, service providers and legal processes prevent any absolute promise of warrant immunity.

**Invariant impact:** This RFC proposes a lasting **review process**, not a silent runtime rewrite: (P-001) default Chuzhoy portal appearance/gesture/public arrival; (S-001) Screen and Portal have distinct authorities; (T-001) nested worlds own clocks and publish bounded events; (A-001) shared flora and art have stable provenance; (I-001) future private identities are separated from navigation and server-operator visibility wherever technically possible; (D-001) every revision tells a backward and forward story in both README and technical manual. Existing accepted v5 world behavior is unchanged. Any future breaking contract needs a versioned RFC, migration and tests.

**Evidence:** [WORLD_MANIFEST.json](WORLD_MANIFEST.json), [TECH_MANUAL.html](TECH_MANUAL.html), [shared portal notes](shared/legacy/PORTAL_PROTOCOL.md), [canonical portal registry](contracts/portal_registry.json), [screen notes](shared/legacy/SCREEN_PROTOCOL.md), [architecture RFC](docs/ARCHITECTURE_RFC.md), [revision checker](tools/check_docs_covenant.mjs), [reconciliation](docs/RECONCILIATION.md). Verification of the proposed checker and ruleset is distinct from real-world GPU tests, source reconciliation and a protected-branch setting; do not claim those have happened because this proposal exists.

#### A living catalogue of hopes (proposed, not shipped)

| Durable ID | What future builders should preserve and attempt |
| --- | --- |
| **FW-PORT-001** | One canonical Chuzhoy portal frame, membrane, activation and arrival contract across default worlds, plus a reviewed registry of genuinely custom portals; preserve the possibility of narratively dishonest thresholds without violating a security promise. |
| **FW-SCR-001** | World-space HTML Screens, readable focus/close, opt-in VNN and safe cross-origin framing; experiments with multiple screens, projection, and screen-to-world meaning without unintended privileges. |
| **FW-CHU-001** | Extract the master floral grammar; keep Garden geography canonical; strengthen the obsidian #notMinecraft graffiti; register ruined Cathedral modules, mathematical architecture, stained glass and the unblocked view of the sky without overwriting the Garden. |
| **FW-WIT-001** | Continue the Ravine Cliff root strands, mist seen from the overlook, S-shaped stream, elevation, secret passages, ambient sound, and optional misleading custom thresholds. |
| **FW-ELI-001** | Restore the full dramatic Aslan–Tash way, two rings and seven perspective stations; enrich witness conversations, comparative flood/preservation myths, ethical disagreements, independently timed heavens and living Concordance without turning theology into a numerical grade. |
| **FW-KIL-001** | Complete a physically furnished Victorian House with all H01–H24 and exact source linkage; use the orrery, correspondence, book, portraits, glass and repaired objects to change a visitor's knowledge and sometimes their outside opportunities—not to dictate celestial truth. |
| **FW-CAT-001** | Reconcile Cathedral STEP, GLB, materials, scaling and ruptured stone vaults with Chuzhoy; demonstrate authentic stained glass in architectural frames and an open-sky ruined nave. |
| **FW-GRG-001** | Research a genuinely user-controlled, privacy-minimizing pseudonymous identity and reputation/vault design with explicit threat models, consent, recovery, moderation and legal review. Current fictional bank screens must not solicit real data. |
| **FW-PURG-001** | Recover the original Labyrinth of Purgatorio conception and sources before inventing a level in its name. |
| **FW-MOD-001** | Build inspectable mod examples, one-file preview generation, Git PR previews, an optional AI explanatory layer and consistent source links so humans and agents can extend the tree without copying opaque bundles. |

A roadmap entry is **not permission** to change the scope of another world. Each world keeps its own authorial narrative, while reusing shared contracts. Close an item only with an accepted implementation, evidence and a dated successor entry; otherwise it remains a live invitation.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0006" date="2026-11-10" -->
### 2026-11-10 · R0006 — Live CC0 artwork enters the Kilns, without swallowing the story

**Backwards:** The v5 illustrated nested Kilns graph already held all H01–H24 inquiries and independent local journal. Revision v6 adds an optional current Poly Haven 1k glTF model viewer in the Kilns reading panel, a local GLB proxy inspection button, complete API dependency resolution, a source-art catalogue link, strict upstream host checks, and a hash-verified download script. Official API and CDN CORS checks verified 20 distinct models serving 24 H-object roles. Chromium verified that both the H07 Poly Haven artist model and Webspace proxy render and that simply inspecting an object does not create a journal event. GitHub Actions also built the 20-model original-source ZIP with MD5 checking, a manifest, and complete textures. Original v5 world navigation and story systems remain intact.

**Forwards:** Physically furnish the Kilns as a spatially authored 3D house while preserving each object's narrative and mathematical experiment; build fantasy adaptations from the 20 real historical donors and original procedural geometry rather than confusing source objects with completed magical furnishings. Extend the source-bank viewer to a curatorial/modding workflow with editable scale/rotation, stable provenance, art comparisons, small LODs and indexed cross-world asset use. Unify native WebGL material semantics and house-to-sky bounded event handling. Explore carefully reviewed optional source updates and frozen releases so artists can reproduce a past composition despite changing upstream URLs.

**Not yet:** The artistic models are not committed as binary files to this Git repository, not installed as permanent in-scene furnishing, and not proven on every GPU/browser. Live mode depends on Poly Haven, the public CDN for Three.js and network/CORS availability. Offline only has the original proxy GLBs and illustrated story; the downloadable artist-source ZIP is a fixed batch snapshot. The rest of the unfinished v5 themes (Garden flora, canonical portals, Witch's Hole fog, cathedral roofline, complete Concordance and Purgatorio) are unchanged and remain tracked in RFC-002.

**Invariant impact:** No changes to the P-001 Chuzhoy portal standard, S-001 Screen boundary, public arrival routing, H01–H24 object IDs, or Elisium independent sky. Remote art cannot instruct the world or publish private player records. Three.js viewer is an optional presentation separate from the source-of-truth game logic. Accepted release history is preserved by Git; versioned tags/source ZIPs remain separate from the immutable per-file histories.

**Evidence:** [Kilns interactive viewer](worlds/elisium/kilns/index.html), [live loader source](assets/kilns/polyhaven-live-viewer.mjs), [20-model archive builder](tools/package_polyhaven_batch.py), [browser test](tools/test_kilns_polyhaven.mjs), [Poly Haven source protocol](assets/kilns/LIVE_ART_AND_BATCH.md), [asset mapping](assets/kilns/OBJECTS.json), [WORLD_MANIFEST.json](WORLD_MANIFEST.json), [VERSION.json](VERSION.json). Release publication requires actual merge and successful workflow execution; a staging artifact is not proof of the GitHub Release.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0007" date="2026-11-11" -->
### 2026-11-11 · R0007 — The Kilns returns its discoveries to Elisium (feature-branch candidate)
**Backwards:** Inherit Webspace v6's nested illustrated Kilns, 24 H-object IDs, original proxy models and opt-in Poly Haven study without replacing them. Give the house its own bounded fictional event duration. On return, Elisium displays a one-time projection of H-object observations and elapsed house minutes as House echoes; no theological verdict is assigned.

**Forwards:** Build a parent-owned, authenticated-by-design event receiver for non-sensitive events, and reconcile the native exterior travel clock with the interior clock under a new reviewed schema. Make the window and orrery help visitors actually recognize star patterns while the sky retains its independence. Eventually furnish a navigable 3D interior.

**Not yet:** This is a draft PR, not a merged release. The native Elisium sky is not accelerated or re-phased, the parent learns no private journal text, and no login, shared visitor storage, secure origin separation, WebGL2 visual parity or server backend is delivered. A same-origin sessionStorage handoff is not a security guarantee.

**Invariant impact:** Parent-world hierarchy stays Webspace → Elisium → Kilns. The existing P-001 Chuzhoy portal, S-001 screen, H01–H24 identifiers, optional Poly Haven art inspection, and independent sky remain unchanged. The new child-only contract does not change ordinary root-world named-arrival URLs.

**Evidence:** worlds/elisium/threshold.js, worlds/elisium/index.html, worlds/elisium/kilns/index.html, worlds/elisium/kilns/world.json, worlds/elisium/kilns/tests/test_threshold.mjs and .github/workflows/docs-covenant.yml. CI, review and main deployment remain prerequisites.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0008" date="2026-11-11" -->
### R0008 · Garden of Chuzhoy 6.2.8 Wilderness merge
**Backwards:** Preserves the original Garden 6.2.5.1 HTML as `history/chuzhoy/6.2.5.1/garden_native.html`; the complete v7 repository remains recoverable in Git history at `c6ebe2205a0e322b68585d6bd23307d5606ba761`.
**Forwards:** The canonical Garden at `worlds/chuzhoy/garden_native.html` now uses the exact 6.2.8 standalone wilderness build: southern garden arch ring, layered outer-forest vegetation, deer/ewe/jaguar and two blue-jay ambient sprites, pasture, hidden-well approach, growing marble Creeping Charlie, pink sevenfold and gold structural proposal switches, and camera-facing compass wings. The Garden landing URL and the other world entry points are unchanged.
**Not yet:** Real-device frame-rate and complete WebGL visual acceptance; the artist's cathedral v9 and original Purgatorio wildlife meshes were not present in the 6.2.8 release and have not been fabricated for this merge. Ambient wildlife remains lightweight sprite geometry. The included v8 reconstruction remains a proposal layer.
**Invariant impact:** Portal and action consent rules are preserved by the upstream 6.2.8 game; only the Garden entry's HTML changes. Fortress, Gringotts, Witch's Hole, Elisium, The Kilns, Purgatorio and their files are deliberately not replaced. Distinct native world engines are still allowed to diverge.
**Evidence:** Exact imported 6.2.8 HTML is 1,636,170 UTF-8 bytes, SHA-256 `3fad552d8711e6b46cd199811debb7cc177742104f7cc575d5d66fe1d6446a4d`; see `worlds/chuzhoy/QA_6_2_8.md`. Source recovery script: `tools/extract_chuzhoy_runtime.py`.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0009" date="2026-11-11" -->
### 2026-11-11 · R0009 — The illustrated house becomes a place to walk

**Backwards:** Webspace v6 offered a genuine optional Poly Haven 3D study viewer but no walkable interior; H01–H24 were in a separate illustrated navigation graph. v7 preserves that entire illustrated playable source as `worlds/elisium/kilns/illustrated.html`. New editable scene files implement a nine-cell ground-floor Victorian plan with real door openings and wall collision, an upstairs attic reached from a sculpted spiral stair, keyboard/mouse/touch motion, procedural timber/marble/wallpaper/glass/lighting geometry, physical artifact stands, and dedicated bespoke animated fantasy extensions for every H object. The 20 original Poly Haven 1k model sources are now automatically mounted as physically situated objects in their story rooms on entry, with generated GLB proxies retained for failed remote access. The house session remains local.

**Forwards:** Deepen each artifact's narrative puzzle beyond first action, make all 24 objects visually curated with precise size/rotation/material and ambient audio, add authored interactions between different H artifacts, enrich corridors with character and domestic history, tune low-powered/offline/assistive modes, adapt original architectural CAD and stained-glass color simulation, and finish a geographically convincing stair route. Separate further-advanced source assets from public static releases; freeze approved compositions while allowing optional current-source inspection. Establish meaningful but explicitly bounded echoes from house to Elisium, never automatic theological assessment of the sky.

**Not yet:** The detailed Poly Haven source files are loaded live on demand by room and are not committed as 24 bespoke fantasy GLB binaries. A historical model is an artist original donor: its narrative changes are Webspace-authored procedure layered around it, not an assertion that every texture/material is perfectly remodeled. Full all-device, all-twenty-model visual QA, dialogue voiceovers, complex articulated rigs, and outside sky reactions remain forward work. The illustrated edition and the downloadable v6 fixed source asset bank remain independently accessible. A successful source merge, a green browser CI result, and an independently verified public Pages response are separate publication facts.

**Invariant impact:** All published portal entry tags, P-001 Chuzhoy portal semantics, S-001 Screen separation, 24 H IDs, chapter/inquiry prose, and parent Elisium clock authority are preserved. The Kilns adds geometry, local movement and revised presentation but no new login, persistent public journal, identity sharing or bank dependency. New code continues to meet the backward/forward documentation covenant and source-style contract.

**Evidence:** [3D Kilns source](worlds/elisium/kilns/index.html), [3D engine](worlds/elisium/kilns/house3d.mjs), [physical layout](worlds/elisium/kilns/house-layout.mjs), [24 original interactive fantasies](worlds/elisium/kilns/house-fantasy.mjs), [current CC0 donor mount loader](worlds/elisium/kilns/house-assets.mjs), [historical illustrated fallback](worlds/elisium/kilns/illustrated.html), [browser walk/collision/art tests](tools/test_kilns_house3d.mjs), [world metadata](worlds/elisium/kilns/world.json). Browser-tested and public deployment status must be updated only on real verification.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0010" date="2026-11-11" -->
### 2026-11-11 · R0010 — Cathedral grammar becomes reusable world commons
**Backwards:** The Rev05/06 temple STEP/GLB and stained-glass works were already in `assets/cathedral/`; v9.2 design discussions added detailed arches, shouldered vaults, colored glass and narrative light moods, but their repository-level compiler and Chuzhoy integration were not present on main. This revision adds `commons/cathedral/grammar.mjs`, `catalogue.json`, an independent Chuzhoy opt-in adapter, source provenance/architecture docs, a nine-family geometry regression, and a CI workflow. The current Garden 6.2.8 native HTML and routes are unchanged.
**Forwards:** Attach dressed stone and a broken high stained-glass bay to *measured existing* Chuzhoy 2D wall stations; let one credible surviving vault reveal the missing high temple instead of replacing the forest. Improve recursive muqarnas, analytic STEP solids, tiny atlas/baked lighting and mobile performance; adapt single parts for Purgatorio and nonreligious ruins. Future developers should find hints at the generator functions and follow the art handoff, not paste the original 288 × 192 m temple over the Garden.
**Not yet:** No in-game cathedral mounting, no new Chuzhoy navigation/collision, no Purgatorio level or new portal. The source-first compiler here is an incremental bridge, NOT a full mirror of the separately developed v9.2 GLB/STEP package. Its light effects are descriptors; true WebGL2 rendering, pixel fidelity, device FPS and main-branch deployment require separate verification. The ancient-source stone module is a fictional 0.5 m design unit, not a universal historical Second Temple stone size.
**Invariant impact:** Existing canonical portal/screen distinctions, arrival tags, Garden route graph, fountain, wudu, baptism, hidden well, astrarium, wildlife, flora, compass and gold/pink architecture toggles unchanged. Each world owns coordinates, collision approval and narrative; shared cathedral geometry is opt-in.
**Evidence:** `commons/cathedral/grammar.mjs`, `commons/cathedral/README.md`, `commons/cathedral/catalogue.json`, `worlds/chuzhoy/cathedral-catalogue.mjs`, `worlds/chuzhoy/CATHEDRAL_ART_HANDOFF.md`, `tests/test_cathedral_catalogue.mjs`, `.github/workflows/cathedral-catalogue.yml`. Tests are included; CI and real-world validation must be reported from actual runs.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0011" date="2026-11-11" -->
### 2026-11-11 · R0011 — Reconcile a test's fleeting message with lasting house evidence

**Backwards:** The accepted v7 full GitHub source release is public and recoverable; the 3D house has ten connected spatial areas, preserved H01–H24 interpretations, real in-room historical model mounts, its own local clock and the original illustrated fallback. GitHub's real-browser run established 1,481 physical scene meshes, a keyboard-driven crossing from Vestibule to Common Room, and successful installation of the original H07 Brass Goblets artist geometry in Dining Room. The test then wrongly required a temporary notification to retain the text H07 even though asynchronous original-art loading may replace it. This patch tests the persistent session marginalia instead. It also removes a GitHub Pages configuration request that GitHub's ordinary workflow token lacks permission to execute; the deploy workflow is ready once Pages is enabled in repository settings. No world geometry, portal semantics or object narrative is modified by this revision.

**Forwards:** Finish end-to-end browser regression coverage of all twenty-four fantasy activations, upstairs movement and source-fallback conditions, retain screenshot evidence as art direction improves, and make the public GitHub Pages URL a first-class verified delivery link. Once the account administrator selects GitHub Actions under Settings → Pages, the existing publication workflow can deploy each accepted update without a repeated upload. Continue developing bespoke art and in-house physical affordances rather than confusing an upstream Poly Haven asset with a complete authored interaction.

**Not yet:** GitHub Pages first-time activation has not been proven possible through the current GitHub connection; the earlier deployment run failed with `Resource not accessible by integration`. The public site URL is **not verified live** and must not be advertised as working. The source GitHub release and original CC0 model-bank release already exist publicly. Passing the documentation checker or any single representative model test is not equivalent to full all-device artistic QA; a fresh browser run must establish whether the H-object and staircase tests also pass.

**Invariant impact:** This patch alters a test assertion and an administrative deployment workflow only. It preserves the Garden of Chuzhoy 6.2.8, the v7 house geometry, H01–H24 stable IDs, the Elisium threshold, independent sky, player-held session observations, P-001 portal default and S-001 Screen separation. The v7 public source-release tag is immutable; follow-up main commits remain independently inspectable.

**Evidence:** [GitHub v7 source release](https://github.com/Vitra-Lumenhart/Webspace/releases/tag/webspace/v0007), [browser acceptance test](tools/test_kilns_house3d.mjs), [GitHub Pages workflow](.github/workflows/deploy-pages.yml), [explicit site activation limitation](docs/GITHUB_PAGES_ACTIVATION.md), [3D Kilns](worlds/elisium/kilns/index.html) and [illustrated fallback](worlds/elisium/kilns/illustrated.html). Actual public site availability requires a later successful Pages deployment and HTTP check.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0012" date="2026-11-11" -->
### 2026-11-11 · R0012 — Show the door to the world and the door to its source

**Backwards:** Webspace's v7 Kilns and the complete multiworld federation remained safely archived in the canonical GitHub code tree while its earlier GitHub Pages site could not be activated with the ordinary workflow token. The existing separate Elisium repository had a working GitHub Pages service, so we installed a version-identified publishing mirror there. A new explicit sync copied all six top-level Webspace world entries, the nested Kilns, 24 GLB proxies, world rendering code and relevant assets; it recorded the upstream source commit in the mirror's `ORIGIN.json`. GitHub Pages deployed it successfully, and public HTTP smoke tests confirmed status 200 for the seven-tab entrance, every world entry including the reserved Purgatorio page, the Kilns 3D engine, and its locally hosted Three.js runtime. This update adds clear **Play online** versus **Browse code** links at the top of the README and within the root browser shell.

**Forwards:** Make the public Pages URL and canonical source destination equally obvious to every child-world visitor; add a governed and tested deployment mechanism for future accepted source revisions. Eventually activate a public site directly owned by the Webspace repository or agreed independent host, migrate links without breaking visitors, and then retire the older Elisium repository's *hosting dependency* rather than prematurely deleting an active site. Continue independent work on Garden, Witch's Hole, the Gringotts identity design, and the Kilns' authored 24-object physical narrative. Purgatorio requires recovery of its original design, not an invented completion claim.

**Not yet:** The direct `https://vitra-lumenhart.github.io/Webspace/` Pages site is NOT enabled. The public playable site is presently the verified `https://vitra-lumenhart.github.io/Elisium/webspace/index.html` mirror. Cross-repository synchronization is an intentional controlled publication, not every GitHub source commit automatically becoming a browser deployment. The independent older Elisium root application remains active and must not be deleted until there is an alternative hosting strategy.

**Invariant impact:** No world route, authorial narrative, source object or underlying P-001 portal/S-001 Screen behavior changed. This is a discoverability and publication-address maintenance update. The source remains Webspace/main; the Pages mirror must preserve source hashes and historical design records. The formal Backwards/Forwards ledger and technical manual continue to update together.

**Evidence:** [Live all-world atlas](https://vitra-lumenhart.github.io/Elisium/webspace/index.html), [editable canonical source](https://github.com/Vitra-Lumenhart/Webspace/tree/main), [Elisium hosting repo](https://github.com/Vitra-Lumenhart/Elisium), [deployment sync workflow](https://github.com/Vitra-Lumenhart/Elisium/blob/main/.github/workflows/sync-webspace-mirror.yml), [public URL HTTP verification](https://github.com/Vitra-Lumenhart/Elisium/actions/workflows/verify-webspace-pages.yml), [publishing instructions](GITHUB_PUBLISHING.md).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0013" date="2026-11-11" -->
### R0013 · Chuzhoy 6.3 cathedral source reconciliation (planning only)
**Backwards:** The exact playable Chuzhoy 6.2.8 Garden remains byte-for-byte unchanged. Its successful native arch circuit, gold v8 structure, provisional pink heptagon, fauna, south path, Creeping Charlie and three-knock well are the immutable baseline. The Rev05/06 master, Rev07 socket/commission kit, reconstructed Rev08 microkit and R0010 source grammar have been inventoried and distinguished rather than overwritten.
**Forwards:** [Chuzhoy 6.3 asset reconciliation](docs/CHUZHOY_6_3_ASSET_RECONCILIATION.md) registers a one-bay near-temple import route, adapter boundary, strong sevenfold skyline design, source provenance, site matrix, phone-budget strategy and testable future objectives. The Garden's exterior arch rhythm survives; R0010 dressed stone and glass components should repair its joints without imposing the legacy 288 × 192 m plan.
**Not yet:** No 6.3 scene was built or made playable; the Cathedral R0010 grammar is still unmounted; a full v9/v9.2 GLB/STEP artist archive is not present in the accessible repository; real-WebGL pixels and phone FPS still need visual QA.
**Invariant impact:** All six worlds, Garden 6.2.8 bytes, portal/screen contracts, named arrival tags, local navigation and privacy remain unchanged. This is a planning and inheritance entry, not an API migration.
**Evidence:** Reviewed the current Webspace and Elisium mirror trees, Rev07 tar.gz handoff, Rev08 ZIP/manifest/plans, 6.2.8 embedded source, and R0010 cathedral catalogue; the Rev08 verification script reports 21 part families and a 3,941-triangle Chuzhoy sample. Planning document: docs/CHUZHOY_6_3_ASSET_RECONCILIATION.md.
<!-- /WEBSPACE-LEDGER -->
<!-- WEBSPACE-LEDGER id="R0014" date="2026-11-11" -->
### 2026-11-11 · R0014 — Elisium sovereign sky, twelve historical names and a library that gives tools (feature-branch candidate)

**Backwards:** This Elisium-owned v8 feature branch preserves the existing 4.6 land graph, sky renderer, 64 fictional literary interlocutors, twelve H-object pairs, and 3D Kilns v7 child. The parent now retains its native running iframe while the child opens as a nested house; returning projects allowed H-object IDs into the existing 4.6 House Memory and explicitly offers a Concordance Lens tune when both companions were studied. A separate sky atlas depicts twelve Iranian solar month dedications alongside twelve historically distinct zodiac signs, with verified Tishtrya/Sirius (Tir) and Dey/Ahura Mazda reference points and a literary Leo/Aslan analogy. Outdoor observing requires the proper star-tip vantage, skyward mode and camera visibility; witnessed signs yield small bounded symbolic witness/discernment changes, not divine judgment. A single-link Quiet Circle is attached behind the portal, out of the initial forward view; nonbelief and refusal are never graded. A synthetic statistical lab demonstrates selection, uncertainty and clustering for a hypothetical seven-billion-record Matrix thought experiment. Kilns v0.6 curator and manual plus the proposed 90-chapter SGM textbook informed 24 improvement specifications in its separate handoff.

**Forwards:** Replace schematic zodiac silhouettes with a sourced astronomical star catalog, place the Quiet Circle’s physical stones in the native GPU mesh, connect timed evidence loops to all seven traditions and the full human consequences of the Second Cup, build actual mathematical mini-games inside individual 3D objects, reconcile the independent parent travel clock with Kilns duration, and serialize the original 4.6 narrative across browser reloads. A real Matrix/Synapse or OpenClaw experiment would require a separately authorized backend, consent, documented tools and sandboxing; a hypothetical social sample never warrants claiming to know consciousness.

**Not yet:** This is an unmerged, potentially unstable v8 branch. Sky signs are illustrative sign-sector geometry, NOT an accurate star catalog or proof that Zoroastrian months historically coincide with tropical zodiac sectors. The SGM outline is a proposed 90-chapter textbook, not a finished manual. Most H-object exercises are proposals, not new 3D code. The original game clock is retained while visiting the Kilns but is not advanced by the house clock. The current Quiet Circle visual stone ring is a lightweight HUD element rather than permanent native WebGL sculpture. Browser CI and GitHub Pages sync must pass before any release is claimed. No external messages, private correspondence or agent systems are accessed.

**Invariant impact:** Hierarchy remains Webspace/main → Elisium parent → Kilns child. Chuzhoy P-001 and S-001 contracts, other game worlds, existing Poly Haven art provenance, separate seven-point belief traditions and the independent native 4.6 sky's astronomical authority remain intact. The quiet circle has one reversible path; a voluntary departure never coerces conversion. This branch creates its own world-scoped workflow without altering the separate legacy Elisium hosting repository.

**Evidence:** [v8 wrapper](worlds/elisium/index.html), [atlas engine](worlds/elisium/sky-atlas.js), [twelve-month + sevenfold data](worlds/elisium/atlas-data.json), [24 SGM object improvement handoff](worlds/elisium/kilns/SGM_OBJECT_LAB_v8.md), [Node tests](tests/test_elisium_atlas_v8.mjs), [Chromium acceptance](tools/test_elisium_v8_browser.mjs), [dedicated PR checks](.github/workflows/test-elisium-v8.yml), and [paired technical entry](TECH_MANUAL.html). Research references are documented with the object handoff; Webspace main and published Pages are unchanged until review.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0015" date="2026-11-11" -->
### 2026-11-11 · R0015 — Version-aware archives and an accepted Elisium parent world

**Backwards:** Elisium v8's reviewed, merged R0014 restored native 4.6 persistence while visiting its 3D Kilns child, added the illustrative Iranian month/zodiac sky atlas, historical Tir/Tishtrya–Sirius and Dey/Ahura Mazda connections, Leo–Aslan analogy, a quiet secular exit, and 24 SGM object proposals. The real Chromium parent/child playtest and the Kilns, cathedral and revision-covenant regression suites passed. Because the older source-release workflow unconditionally asserted root version 7, its first post-v8 run failed even though the accepted gameplay tests passed. The existing v7 GitHub release was not altered.

**Forwards:** Preserve each immutable tag `webspace/vNNNN` as its own full-source ZIP. The historical `.github/workflows/release-v7.yml` filename now contains a version-aware release job which derives the name from `VERSION.json`; v8 may have a new immutable archive without replacing the earlier v7 release. Later releases should migrate the historical workflow filename and validate publication links to a verified live host. Continue the separate, deliberate Elisium Pages mirror synchronization rather than assuming every source commit is a live deployment.

**Not yet:** No claim that the Webspace-owned GitHub Pages site was enabled; GitHub Pages configuration remains a separate privilege boundary. The existing Elisium Pages mirror is a distinct repository with a deliberate sync workflow. The 12 sky glyphs are schematic, most 24-object mathematical experiments remain proposals, external Matrix/OpenClaw are not connected, and no full native save across browser closures or independent clock reconciliation is implemented.

**Invariant impact:** Existing root version 7 tag, 24 Kilns IDs, Chuzhoy portal contract, other world assets and the Chuzhoy R0013 historical entry are preserved. This entry corrects **active version metadata** from 'branch candidate' to accepted canonical v8; it does not rewrite historical entries. No user identity, secret, private journal or prohibited remote command passes from the Kilns to Elisium.

**Evidence:** [R0014 Elisium runtime](worlds/elisium/index.html), [v8 browser test](tools/test_elisium_v8_browser.mjs), [version-aware release workflow](.github/workflows/release-v7.yml), [root version](VERSION.json), [manifest](WORLD_MANIFEST.json), and paired R0015 technical manual. Release and Pages workflow results must be checked independently.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0016" date="2026-11-24" -->
### 2026-11-24 · R0016 — Belowroads: The Unwritten Sign, chamber prototype DW-R0001

**Backwards:** Added an isolated first-person single-chamber native WebGL2 prototype, seeded continuous rock mesh and triplanar GLSL shading, handheld light and attenuated entrance daylight, inspectable original compass/hammer, positional audio, a viewpoint-dependent sixth mark and bounded local thaum controls.

**Forwards:** Prove the rendering and controller before extending the training park; later integrate layered hex/SDF topology, Rapier/BVH, five encounters, registered Witch's Hole route and persistent Belowroads services.

**Not yet:** General volumetric/hex generation and physics-engine collision, complete art polish, real browser/mobile playtest, portal installation, remote Vitra or economic system. Native GLES compile/link and central parametric envelope tests passed; environment Chromium did not provide WebGL2. Pages configuration and deployment not verified.

**Invariant impact:** This is a new directory only, not a modification of other world runtimes, protected Abandoned Well, Ravine Cliff, or portal authority. No Canvas2D replacement, identity, wager or real account credit. Prior source is preserved by Git history. Existing canonical v8 release metadata is not relabeled as a new release.

**Evidence:** [Self-contained chamber](worlds/belowroads/index.html), [readable template](worlds/belowroads/index.template.html), [technical manual](worlds/belowroads/TECH_MANUAL.html), [local checks](worlds/belowroads/tests/validate.mjs), [shader validation](worlds/belowroads/tests/validate_glsl.py).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0017" date="2026-11-24" -->
### 2026-11-24 · R0017 — Belowroads DW-R0002: The Limestone Descent

**Backwards:** R0001 ran in the user's browser. R0002 preserves Station 1 and expands its seeded native 3D shell to 32 m, a tall dissolution chamber, asymmetrical relief, calcite formations, puddles and gravel. Adds lamp depth-map shadows, richer materials, ASCII survey intro, body-height-derived movement bounds and approximate obstacle collision.

**Forwards:** Establish visual and movement quality before the next stations; later replace parametric envelope with full hex/SDF topology and robust mesh physics.

**Not yet:** Browser/mobile R0002 playtest, full mesh collision, real water reflection, external photogrammetry, full volumetric generation, portal installation and persistent services. Native GLES rendered four views without GL errors; six seeded approximate grid routes reach the terminus and a valid mark-reveal viewpoint. Some shadow aliasing remains. No Pages deployment inferred.

**Invariant impact:** Prior R0001 remains in Git commit 0f0db4f3e543c6f5e0cf7d4e215ef8864af60119. Other worlds, protected routes, economic authority and private state are unchanged. One safe chamber, no Canvas2D fallback, no wagers.

**Evidence:** [R0002 game](worlds/belowroads/index.html), [editable template](worlds/belowroads/index.template.html), [manual](worlds/belowroads/TECH_MANUAL.html), [route tests](worlds/belowroads/tests/validate.mjs), [native renderer](worlds/belowroads/tests/render_native.py).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0018" date="2026-11-24" -->
### 2026-11-24 · R0018 — Belowroads DW-R0003: The Bedded Cavern

**Backwards:** Replaces the swept shell with a volumetric implicit rock field, integrated residual column, side recesses, eastern bypass, shelf and roof dome. Shared stratification drives shape and material. Indexed marching tetrahedra and field-based body clearance; existing entry, survey props and Station 1 retained.

**Forwards:** Reusable procedural cave assets; later layered hex topology, adaptive/chunk meshing, robust collisions and the remaining stations.

**Not yet:** Full metric SDF, general hex navigation, Rapier/BVH, photogrammetry, POM, mobile and browser playtest, live Vitra, further stations. Shadow artifacts remain. Six seed route/reveal checks and default mesh topology audit passed; four native GLES renders without GL errors.

**Invariant impact:** Prior R0002 preserved at d8499e7d953b134f59aa41b2ec2ff518975084ec. No other worlds, portals, protected geometry, financial authority or private state changed. One safe WebGL2 chamber, no Canvas2D fallback.

**Evidence:** [Game](worlds/belowroads/index.html), [source template](worlds/belowroads/index.template.html), [technical manual](worlds/belowroads/TECH_MANUAL.html), [tests](worlds/belowroads/tests/validate.mjs).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0019" date="2026-11-24" -->
### 2026-11-24 · R0019 — Belowroads DW-R0004: The Sculpted Cavern

**Backwards:** R0003's chamber and story retained. Adds warped bedding, jittered erosion cells, irregular block relief, solid-space cellular grains, variable mineral spires and folded calcite draperies. Packed vertex attributes reduce stride from 36 to 24 bytes. Mark query cached until regeneration.

**Forwards:** Reusable procedural formation assets with bounded memory; material-dependent fracture and integrated deposit collision remain future work.

**Not yet:** Physically calibrated mineral fabric, grain-scale fracture, standalone generated GLBs, swept collision, mobile/browser performance, shadow refinement, further stations. Six seed route checks and default shell topology audit passed; four native GLES packed-attribute views rendered without GL errors.

**Invariant impact:** R0003 preserved at 05cb3ff6484c4f702aeeaadab90d2af3e497f1a2. No other worlds, portals, financial authority or private state changed. Single safe station, ASCII entry, no Canvas2D fallback.

**Evidence:** [Game](worlds/belowroads/index.html), [template](worlds/belowroads/index.template.html), [manual](worlds/belowroads/TECH_MANUAL.html), [route tests](worlds/belowroads/tests/validate.mjs), [native renderer](worlds/belowroads/tests/render_native.py).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0020" date="2026-11-24" -->
### 2026-11-24 · R0020 — Belowroads DW-R0005: The Lantern Pass

**Backwards:** R0004 confirmed in user browser. Controlled native comparisons reproduced stipple without shadows; material relief/filtering and field normals corrected. Separate deposit visibility and gray geometry identified vertical shell artifact; remove abrupt profile cutoff and correct erosion neighborhood. High precision PCF, cached lamp shadow transforms, conservative spatial index-range culling, diagnostic switches and selectable render scale.

**Forwards:** Scale to a larger cave through portal visibility, streamed chunks, local light fields and level of detail rather than full-scene submission.

**Not yet:** User hardware and browser timings, complete renderer profiling, actual portal occlusion, LOD, indirect light and further stations. Native comparisons use CPU llvmpipe and expanded triangles, not browser indexed geometry. Mesh increases to 323832 triangles. Six seed routes, topology, GLSL, and AABB corner checks passed.

**Invariant impact:** Prior R0004 preserved at baa606c15b2e3189d8235c814e68700c59484a3c; one safe chamber, original ASCII and gameplay, no other worlds or private state changed.

**Evidence:** [Game](worlds/belowroads/index.html), [manual](worlds/belowroads/TECH_MANUAL.html), [comparison harness](worlds/belowroads/tests/compare_lighting.py), [culling check](worlds/belowroads/tests/validate_culling.mjs).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0021" date="2026-11-24" -->
### 2026-11-24 · R0021 — Belowroads DW-R0006: The Penumbra Pass

**Backwards:** R0005 browser preview showed exaggerated relief and hard dark edges. Preserve rock field and positions, interpolate density-lattice gradients, soften material seams and relief, add metric receiver-plane shadow comparisons and bounded blocker-dependent penumbra plus local lamp-dependent reflected-light proxy. Existing shadow modes retained.

**Forwards:** Player GPU testing, visibility-aware local lighting and scalable geometry.

**Not yet:** True area lights, indirect light transport, browser profiling or next stations. New shadow filter has more samples; no performance gain claimed. Native software shader comparisons use the same new normals for both shaders. Six seed routes, topology, GLSL and culling checks passed.

**Invariant impact:** Prior R0005 preserved at 12ea37adcc4857c7fbba5784a9a97336ed415224. No cave shape, gameplay, other worlds, account or economic changes. Same mesh and shadow-map memory.

**Evidence:** [Game](worlds/belowroads/index.html), [manual](worlds/belowroads/TECH_MANUAL.html), [comparison harness](worlds/belowroads/tests/compare_r0006.py), [measurements](worlds/belowroads/evidence/r0006_results.json).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0022" date="2026-11-25" -->
### 2026-11-25 · R0022 — Gringotts GRG-R0001: The Ledger and the Seal

**Backwards:** Preserved legacy Gringotts and consolidated the gamebox, identity covenant and optional world economy designs into an independent synthetic accounting laboratory.

**Forwards:** Durable signed grants, scoped authentication, privacy and vault research, optional world adapters, 3D integration.

**Not yet:** No production security, real money, credentials, persistence, signatures, concurrent database or browser testing.

**Invariant impact:** Whitehat reference only, all worlds optional, separate toy theft practice yard cannot affect bank. Full prior tree retained at 2bd54b4f93ad09802a37e07c65d266699385468f.

**Evidence:** [Laboratory](worlds/gringotts/ledger-and-seal.html), [manual](worlds/gringotts/TECH_MANUAL.html), [tests](tests/gringotts-r0001.mjs); 39 model assertions executed before commit.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0023" date="2026-11-25" -->
### 2026-11-25 · R0023 — Gringotts GRG-R0002: The Closed Estate

**Backwards:** Readback destructive test found late escrow refunds could credit a closed estate in R0001. Route late settlements to succession, including zero-balance estate closure.

**Forwards:** Design explicit beneficiary, dispute, escrow and recovery policies and durable concurrent ledger.

**Not yet:** Real authentication, cryptographic grants, concurrency, browser or production tests. No actual inheritance or funds.

**Invariant impact:** No changes outside Gringotts and paired records; prior R0022 preserved at 00cb48fe4c1faa7866e722f7e4b16701b53f87ac. Toy yard remains isolated.

**Evidence:** [Model tests](tests/gringotts-r0001.mjs), [results](worlds/gringotts/evidence/r0001-tests.json); 44 assertions passed on patched source.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0024" date="2026-11-25" -->
### 2026-11-25 · R0024 — KatKit Kilmainham R001 candidate

**Backwards:** Eight-node independent asylum, original dilemmas, actual KayKit geometry, Luna sky, legacy rose and Witch fern functions.

**Forwards:** Texture atlas, current Garden source, Witch sprites, movement and portal acceptance.

**Not yet:** Browser, GPU, visual, covenant and regression checks; no public deployment or accepted release.

**Invariant impact:** Existing worlds untouched; base 5137a507cbb39bd29a78eb1e751c6e11ed99aec4 retained; no private data transfer or portal change.

**Evidence:** [World](worlds/katkit-kilmainham/index.html), [README](worlds/katkit-kilmainham/README.md), [manual](worlds/katkit-kilmainham/TECH_MANUAL.html); 36 static graph and option assertions.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0025" date="2026-11-25" -->
### 2026-11-25 · R0025 — KayKit Kilmainham R002 asset laboratory

**Backwards:** Correct title and canonical candidate directory; R001 narrative preserved at original URL and as chronicle. WebGL2 textured asset viewer with five original KayKit meshes and two atlases.

**Forwards:** Verify actual GPU rendering and architectural dimensions, then integrate shared Webspace navigation, sky and flora.

**Not yet:** Headless Chromium refused WebGL2 initialization; rendered pixels, covenant, portal, cross-world regression and deployment unverified. Fixed viewpoints, no walking. Procedural structural geometry is provisional, not a measured Gaol survey.

**Invariant impact:** No accepted worlds or portal contracts changed. R001 retained at 9824cf8082fb2a6c391f10a2cf3f16f0137e44fb; candidate only.

**Evidence:** [Viewer](worlds/kaykit-kilmainham/index.html), [source](worlds/kaykit-kilmainham/viewer.js), [manual](worlds/kaykit-kilmainham/TECH_MANUAL.html). Node syntax and five OBJ UV checks, two PNG decode checks passed.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="R0026" date="2026-11-25" -->
### 2026-11-25 · R0026 — KayKit Kilmainham R003: native glTF laboratory

**Backwards:** Replace custom OBJ renderer with existing Kilns Three.js r168 and original KayKit glTF/buffers/texture atlas. Eight asset inspections and three-tier court study.

**Forwards:** GPU inspection, fix stairs/gallery joins at native dimensions, verify module snapping; integrate independent world navigation later.

**Not yet:** Browser/GPU/pixel verification, runtime interaction, covenant and regression tests; rail/roof placeholders, staircase not connected. No portal or deploy.

**Invariant impact:** Candidate only; all other worlds untouched; R002 rollback 4ef955ea1ac634550677da49b426310fd11819dc. Reuse existing MIT vendor and CC0 KayKit assets.

**Evidence:** [Viewer](worlds/kaykit-kilmainham/index.html), [offline distribution](worlds/kaykit-kilmainham/standalone.html), [manual](worlds/kaykit-kilmainham/TECH_MANUAL.html). Eight glTF manifests, buffer lengths/ranges, PNG signatures and JS syntax checked.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0027" date="2026-11-25" -->
### 2026-11-25 · R0027 — KayKit Kilmainham R004: The East Wing

**Backwards:** Replace asset laboratory entry with playable three-tier court, movement, stair transitions, three seals and return objective. Preserve R003 in Git.

**Forwards:** Actual browser and hosted URL verification, full mesh collision, cells and world narrative.

**Not yet:** Full physical collision, measured reconstruction, flora, sky, portals; publication and browser test results pending.

**Invariant impact:** Independent world only; shared vendor unchanged; R003 rollback 1919c743f3bbcba780cd1a8e82476582ac22229e.

**Evidence:** [Level](worlds/kaykit-kilmainham/index.html), [layout](worlds/kaykit-kilmainham/layout.mjs), [browser test](worlds/kaykit-kilmainham/test-browser.mjs).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0028" date="2026-11-25" -->
### 2026-11-25 · R0028 — Kilmainham R004 navigation and CI erratum

**Backwards:** Run 45737478695 failed before browser startup; replaced ambiguous overlapping floor selection with explicit stair state. Run 45737977286 passed all 15 route waypoints but Playwright 1.56.1 rejected ubuntu26.04-x64. Pin CI to supported Ubuntu 24.04 and prefer installed Chrome.

**Forwards:** Confirm actual WebGL2 frames and keyboard input, then publish a live level.

**Not yet:** New CI result and public deployment unverified; no full mesh collision.

**Invariant impact:** World-specific layout and CI only, shared vendor unchanged. Prior commit 6a16d1f87ab68ada225f0edd7d62690f91db830c retained.

**Evidence:** [Route passed, browser install failed](https://github.com/Vitra-Lumenhart/Webspace/actions/runs/45737977286), [workflow](.github/workflows/test-kilmainham.yml), [layout test](worlds/kaykit-kilmainham/test-layout.mjs).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0029" date="2026-11-26" -->
### 2026-11-26 · R0029 — Kilmainham R011: The Choir of Consequences

**Backwards:** R010 architecture, weathering and four-node route preserved; additive event engine, seven power profiles, five human identities, historical occasions and local causal dialogue.

**Forwards:** verify actual browser and hosted play, actor embodiments and speech placement, richer event database and canon Triangle recovery.

**Not yet:** browser/CI verification, live deployment, canonical Triangle and rivalry assignments, full civilization simulation, visible demigod models.

**Invariant impact:** world-local state, shared renderer and other worlds unchanged. R010 preserved at a3c9a94df6210bcd05969a047f8623387a06358a.

**Evidence:** [Choir engine](worlds/katkit-kilmainham/choir.mjs), [canon](worlds/katkit-kilmainham/choir-canon.json), [test](worlds/katkit-kilmainham/test-choir.mjs), [lore](worlds/katkit-kilmainham/LORE_R011.md).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0030" date="2026-11-26" -->
### 2026-11-26 · R0030 — R011 embodiments and delayed obligations

**Backwards:** Vendored nine actual GLBs, separated human cast from shape-changing powers, added delayed commitment events and witnessed feedback. R010 architecture unchanged.

**Forwards:** Actual frame and route QA; exact ethical triangle and rivalry assignments, more diverse historical events, source animation clips.

**Not yet:** Browser validation, publication, full NPC pathfinding and original animation clips; canon Triangle unresolved.

**Invariant impact:** World-local narrative and presentation only; no shared state edits.

**Evidence:** [Asset register](worlds/katkit-kilmainham/characters/PROVENANCE.json), [embodiments](worlds/katkit-kilmainham/choir-embodiments.js), [engine](worlds/katkit-kilmainham/choir.mjs), [tests](worlds/katkit-kilmainham/test-choir.mjs). Direct deterministic replay and parent receipt checks passed.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0031" date="2026-11-26" -->
### 2026-11-26 · R0031 — Kilmainham director's commentary

**Backwards:** R010 architecture and R011 Choir retained; ten design comments archived verbatim.

**Forwards:** Five playable districts and five historical ages; autonomous human witnesses, symbolic idiom, cinematic staging and verified live level.

**Not yet:** All proposed expansion, simulation and browser work remains forward direction; no delivery date asserted.

**Invariant impact:** Documentation only; no game or shared runtime edits. R011 prior head e8f4a90b99a282fcc26bd7089ee103928f47aeeb preserved.

**Evidence:** [Director's commentary](worlds/katkit-kilmainham/DIRECTORS_COMMENTARY.md), [PR #24 discussion](https://github.com/Vitra-Lumenhart/Webspace/pull/24). Ten posted comments read back.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0032" date="2026-11-26" -->
### 2026-11-26 · R0032 — Kilmainham classical cinema school

**Backwards:** Preserve the ten earlier director notes; add twelve posted and verified classical cinema studies and twenty original scene directives.

**Forwards:** Silent staging, sacred drama, prison cinema, Japanese and international humanism, courtroom drama, ensemble scenes, historical palette and psychological suspense.

**Not yet:** All proposed scenes, visual design and district expansions remain creative objectives, not shipped features.

**Invariant impact:** Documentation only; no gameplay or shared runtime changes. Prior head 452fd088b80865261cd7e86b81858a31e0c8897a preserved.

**Evidence:** [Classical Cinema School](worlds/katkit-kilmainham/CLASSICAL_CINEMA_SCHOOL.md), [PR #24 discussion](https://github.com/Vitra-Lumenhart/Webspace/pull/24); twelve comments read back.
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="R0033" date="2026-11-26" -->
### 2026-11-26 · R0033 — Kilmainham Classical Cinema School, Book II

**Backwards:** Preserve the earlier twenty-two notes and archive six further verified discussion comments.

**Forwards:** Choreography, original musical motifs, miniature theatre, historical epics, humane comedy and individual character studies.

**Not yet:** All proposed scenes and artistic objectives remain future work.

**Invariant impact:** Documentation only. Prior head eec0cafbece54e796429113201dd5dd04217a414 preserved.

**Evidence:** [Classical Cinema School, Book II](worlds/katkit-kilmainham/CLASSICAL_CINEMA_SCHOOL_II.md), [PR #24](https://github.com/Vitra-Lumenhart/Webspace/pull/24).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R012-FND" date="2026-11-26" -->
### 2026-11-26 · KIL-R012-FND — The Institution of Doors (technical foundation)

**Backwards:** Preserve user-confirmed R010a art and geometry, R011 Choir/embodiments, seven powers and five humans, and the 28 director notes in PR #24. Audited current Webspace main separately: Kilns, Thousand Chances TC-R0009, Belowroads DW-R0006, portal and Screen policy. R011 remains draft and needs R010a/main reconciliation.

**Forwards:** Adult-scale bodies, swept 3D route and collision, taller stair canopy, full-height gallery screen, service dumbwaiter, 138 stable flat-leaf addresses, one enterable upper cell, reversible West Wing/Cloister extensions, reserved Archive/Undercroft, spatial Choir receipts, five historical clocks and object biographies, authored idiom and sound, browser release gates.

**Not yet:** Candidate spatial and occurrence contracts only, not connected to the renderer or Choir. No new GLBs, traversable staircase, playable districts, actual geometry collision, live shader/browser verification or publication. Canonical Triangle and Paley assignment unresolved.

**Invariant impact:** No existing runtime, root manifest, portal policy, R010a art, canonical lore, Drive or Pages mutation. Local cell crossings are not federation portals. No private state crosses public arrival tags. Preserve prior branch and source history.

**Evidence:** [R012 scope](worlds/katkit-kilmainham/R012_SCOPE.md), [spatial contract](worlds/katkit-kilmainham/spatial-contract.mjs), [occurrence contract](worlds/katkit-kilmainham/occurrence-contract.mjs), paired test modules. Executed fetched JS with import/assert adapter: 593 spatial and 20 occurrence assertions, 548 proposed route samples; not Node CI or actual scene geometry tests.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R012-HOIST" date="2026-11-26" -->
### 2026-11-26 · KIL-R012-HOIST — The ordinary work of a food lift

**Backwards:** Preserve R012 foundations, R011 Choir, accepted R010a hall, flat doors and existing ground route. Replace speculative enclosed hoist with documented exposed pulley system; museum pack and NIAH identify kitchen trapdoor, two poles and three-tier meal delivery.

**Forwards:** Treat the hoist as a recurring service asset, not a supernatural power. Actual meal distribution choreography, service-ledger-to-Choir adapter, component history, reusable maintenance schedules and physical upper gallery access. Export and visually review the asset before acceptance.

**Not yet:** Historic carrier and exact dimensions unknown; geometry interpreted from wide photographs and museum description. No exported GLB, animated crew, integrated Choir receipts, new upper travel or live browser/Pages verification.

**Invariant impact:** Existing four-node route and Choir remain; hoist is not a passenger elevator or portal. New simulation is local and separate. Restored R010a startup diagnostics, shader repair and safe mode. No main or Pages/Drive changes.

**Evidence:** [Food hoist study](worlds/katkit-kilmainham/FOOD_HOIST.md), [state model](worlds/katkit-kilmainham/food-hoist.mjs), [view](worlds/katkit-kilmainham/food-hoist-view.js), [tests](worlds/katkit-kilmainham/test-food-hoist.mjs). 4,290 assertions executed in JS isolate with assert adapter, four completed rounds, 60 events; syntax and initialization order checks. Not a browser test.
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R013-IRON" date="2026-11-27" -->
### 2026-11-27 · KIL-R013-IRON — Photographic ironwork correction

**Changed:** Inspected Colin Main Hall reference and revised the actual hoist head geometry. Projecting four-spoke sheave, narrow pierced lower web, open crosshead, fixed axle, visible rope wrap. Stair and bridge cage runtime uses shared adult profile. Existing Choir, hoist operation, route and art preserved.

**Checked:** 596 spatial assertions, 548 planned route points, 4290 hoist assertions; conservative headroom 2.59m at body edge plus margin. JavaScript parse. Not full collision or browser verification.

**Deferred:** GLB export, visual comparison at full resolution, playable stair/cell, full-height screens and live deployment. No main/Pages/Drive changes. [Technical spec](worlds/katkit-kilmainham/R013_IRONWORK.md).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R014-LIGHT" date="2026-11-27" -->
### 2026-11-27 · KIL-R014-LIGHT — Weather, iron and light

**Changed:** Deep roof lattice haunches and elevation bands, separate pierced hoist arms, cached shadow map with periodic cloud transmission, precomputed lamp volume, selectable oblique storm shadows, optional thunder/dust shaft effect. No narrative authority or traversal changes.

**Checked:** 65,550 numerical assertions via JS adapter; 11 modules parse. 352,896 bytes CPU field arrays, 148,096 bytes GPU texel payload, existing shadow target separate. Live WebGL, visual comparison, actual performance and audio unverified.

**Deferred:** Actual browser acceptance, exported GLBs, upper gallery traversal, exact measured historical dimensions, full volumetric scattering and dynamic actor shadows. [Technical specification](worlds/katkit-kilmainham/R014_LIGHT_FIELDS.md).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R015-CHIA" date="2026-11-28" -->
### 2026-11-28 · KIL-R015-CHIA — Chiaroscuro

**Changed:** R014 screenshot-based corrections: localized lamp field, cloud glass, cool lightning with actor shadow snapshot, subdued pose/palette and contact shade, roof spring shoes, compact HUD and sky status reset. No lore, door graph or prior branch changes.

**Checked:** 65,550 field assertions via JS adapter, five modules parsed. Same lighting textures, one 2048² shadow allocation; shared contact decal. Actual shader, performance and rendering unverified.

**Deferred:** physical stairs and cells, GLB export, motion/collision, visual approval. [Specification](worlds/katkit-kilmainham/R015_CHIAROSCURO.md).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R016-SKY" date="2026-11-28" -->
### 2026-11-28 · KIL-R016-SKY — Living Sky

**Changed:** Ordinary day cycle now includes storms; visible moving sky aperture shares existing cloud atlas; explicit preview and diagnostics. User-approved dialogue and hoist preserved.

**Checked:** 65,581 numerical assertions via JS adapter; no new field texture allocation. Browser rendering, shader and audio unverified.

**Deferred:** Physical traversal, GLB export, cinematic and performance acceptance. [Review](worlds/katkit-kilmainham/R016_LIVING_SKY.md).
<!-- /WEBSPACE-LEDGER -->


<!-- WEBSPACE-LEDGER id="KIL-R017-SHADOW" date="2026-11-29" -->
### 2026-11-29 · KIL-R017-SHADOW — Shadow Theatre & the Luminous Vault

**Changed:** Code-facing lighting spec and renderer-independent reference math; analytically diagnose storm aperture miss, separate physical visibility from art-directed key, propose depth/parallax/halo and optional air scattering. 234 assertions via JS adapter; 2 MiB proposed R8 receiver atlas. Approved R016 gameplay remains unchanged.

**Deferred:** Actual baking, GLSL integration, GPU/visual verification and deployment. No new runtime or narrative behavior. [Specification](worlds/katkit-kilmainham/R017_SHADOW_THEATRE.md).
<!-- /WEBSPACE-LEDGER -->

<!-- WEBSPACE-LEDGER id="KD-R001" date="2026-11-30" -->
### 2026-11-30 · KD-R001 — The Three Witnesses
**Backwards:** R016 runtime and R017 research promoted unchanged in normal play from the misspelled directory; old R004 preserved in history/kaykit-kilmainham-r004; immutable parent 2dd2959749d897d5c1e90ba0c21b24cdd48d6e40. Historical ledger paths above are preserved as written: resolve old paths at the parent commit rather than rewriting history.
**Forwards:** Three photo-linked camera stations, API-controlled weather and frame captures, display metrics, CI evidence and original photo archive. First run 36 captures and three verified JPEGs; second run 36 material-settled captures, photo reacquisition rate-limited. Archive reuses verified first artifact and settled second metrics.
**Not yet:** Exact camera registration, calibrated HDR probes, eye dynamics and Pages release. First run mixed map states. No claim of hardware GPU performance.
**Invariant impact:** Laboratory only; existing player mechanics unchanged. Canonical entry corrected; Choir CI uses full history.
**Evidence:** [Specification](worlds/kaykit-kilmainham/DYNAMICS_R001.md), [manifest](worlds/kaykit-kilmainham/reference-manifest.json), [successful initial run](https://github.com/Vitra-Lumenhart/Webspace/actions/runs/46418497687), [settled captures](https://github.com/Vitra-Lumenhart/Webspace/actions/runs/46418805238).
<!-- /WEBSPACE-LEDGER -->


## Kilmainham R018 • The Ninth Bell (27 December 2026)

Open worlds/kaykit-kilmainham/index.html over HTTP. Pause at Intake for Finch and Vale. Drag to turn, use compass markers to walk and select local testimony at the Crossing and Chapel. Sky & sound offers a five-second storm preview. Read aloud uses the browser voice when available. The illustrated reading preserves the four decisions without WebGL. The dialogue is an authored sequence per arrival, independent of the existing Choir. It does not simulate the whole Door Rounds population.

Source branch kilmainham-dynamics also contains worlds/elisium. The delivery mirror retains /Elisium/ and adds /Elisium/Kilmainham/. Archive archive/kilmainham-r018 retains the previous tree. For future releases copy only the runtime files listed in release-kilmainham.txt to Kilmainham/ on Elisium main, preview locally and push once. Keep private labs and photos out of the mirror.
