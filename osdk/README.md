<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-manga — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-manga-v1`
- **Display Name**: Manga Publishing Workflow Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mangaPublishingWorkflowToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mangaPublishingWorkflowToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MangaTitle` (PK: `entityId`) — A manga work registered in the publishing workflow, serving as the root entity for chapters and tags.
- `MangaChapter` (PK: `entityId`) — An individual chapter belonging to a manga title, tracking its publication lifecycle.
- `MangaTag` (PK: `entityId`) — A classification tag that can be applied to manga titles for discovery and categorization.
- `IngestSubmission` (PK: `entityId`) — A submission record for manga content ingested from external sources such as Narou.
- `ReadingProgress` (PK: `entityId`) — A record tracking a reader's progress through manga chapters.
