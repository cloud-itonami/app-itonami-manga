export const REPO_FULL_NAME = "cloud-itonami/app-itonami-manga" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-manga-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mangapublishingworkflow" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiManga" as const;
export const ONTOLOGY_DISPLAY_NAME = "Manga Publishing Workflow Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking manga titles, chapters, publication status, and reader progress across the AT Protocol PDS publishing pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/manga-publishing-workflow-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MangaTitle": "entityId",
  "MangaChapter": "entityId",
  "MangaTag": "entityId",
  "ReadingProgress": "entityId",
  "IngestSubmission": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-manga-title": {
    "objectType": "MangaTitle",
    "primaryKey": "entityId"
  },
  "publish-chapter": {
    "objectType": "MangaChapter",
    "primaryKey": "entityId"
  },
  "add-tag-to-title": {
    "objectType": "MangaTag",
    "primaryKey": "entityId"
  },
  "record-reading-progress": {
    "objectType": "ReadingProgress",
    "primaryKey": "entityId"
  },
  "submit-from-narou": {
    "objectType": "IngestSubmission",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
