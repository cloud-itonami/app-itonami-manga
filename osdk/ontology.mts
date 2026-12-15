import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-manga under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMangaTitle = defineObject({
  apiName: "MangaTitle",
  displayName: "Manga Title",
  pluralDisplayName: "Manga Titles",
  description: "A manga work registered in the publishing workflow, identified by its AT Protocol record key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleName: str(),
    authorHandle: str(),
    narouId: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangaChapter = defineObject({
  apiName: "MangaChapter",
  displayName: "Manga Chapter",
  pluralDisplayName: "Manga Chapters",
  description: "A single chapter belonging to a manga title, tracking its publication lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: int(),
    chapterTitle: str(),
    status: str(),
    publishedAt: ts(),
    wordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangaTag = defineObject({
  apiName: "MangaTag",
  displayName: "Manga Tag",
  pluralDisplayName: "Manga Tags",
  description: "A classification tag applied to manga titles for discovery and categorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tagName: str(),
    tagCategory: str(),
    usageCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadingProgress = defineObject({
  apiName: "ReadingProgress",
  displayName: "Reading Progress",
  pluralDisplayName: "Reading Progresses",
  description: "A record of a reader's progress through manga chapters, stored as a PDS record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readerHandle: str(),
    lastChapterRead: int(),
    progressPercent: dbl(),
    lastReadAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestSubmission = defineObject({
  apiName: "IngestSubmission",
  displayName: "Ingest Submission",
  pluralDisplayName: "Ingest Submissions",
  description: "A record of content submitted from an external source such as Narou into the publishing workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    submittedAt: ts(),
    validationPassed: bool(),
    chapterCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTitleHasChapters = defineLink({
  apiName: "titleHasChapters",
  one: {
    object: objMangaTitle,
    metadata: {
      apiName: "chapters",
      displayName: "chapters",
      pluralDisplayName: "chapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaChapter,
    metadata: {
      apiName: "parentTitle",
      displayName: "parentTitle",
      pluralDisplayName: "parentTitle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleCarriesTag = defineLink({
  apiName: "titleCarriesTag",
  one: {
    object: objMangaTitle,
    metadata: {
      apiName: "tags",
      displayName: "tags",
      pluralDisplayName: "tags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaTag,
    metadata: {
      apiName: "taggedTitles",
      displayName: "taggedTitles",
      pluralDisplayName: "taggedTitles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChapterHasReadingProgress = defineLink({
  apiName: "chapterHasReadingProgress",
  one: {
    object: objMangaChapter,
    metadata: {
      apiName: "readingRecords",
      displayName: "readingRecords",
      pluralDisplayName: "readingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReadingProgress,
    metadata: {
      apiName: "chapter",
      displayName: "chapter",
      pluralDisplayName: "chapter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestProducedChapters = defineLink({
  apiName: "ingestProducedChapters",
  one: {
    object: objIngestSubmission,
    metadata: {
      apiName: "producedChapters",
      displayName: "producedChapters",
      pluralDisplayName: "producedChapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaChapter,
    metadata: {
      apiName: "sourceSubmission",
      displayName: "sourceSubmission",
      pluralDisplayName: "sourceSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateMangaTitle = defineCreateObjectAction({
  objectType: objMangaTitle,
  apiName: "create-manga-title",
  displayName: "Create Manga Title",
  description: "Registers a new manga title in the publishing workflow with author handle and initial metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleName: reqStr(),
    authorHandle: reqStr(),
    narouId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishChapter = defineCreateObjectAction({
  objectType: objMangaChapter,
  apiName: "publish-chapter",
  displayName: "Publish Chapter",
  description: "Transitions a chapter from draft to published status and records the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    chapterTitle: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddTagToTitle = defineCreateObjectAction({
  objectType: objMangaTag,
  apiName: "add-tag-to-title",
  displayName: "Add Tag to Title",
  description: "Associates a classification tag with a manga title for discovery purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tagName: reqStr(),
    tagCategory: reqStr(),
    usageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordReadingProgress = defineCreateObjectAction({
  objectType: objReadingProgress,
  apiName: "record-reading-progress",
  displayName: "Record Reading Progress",
  description: "Logs a reader's progress through chapters, updating the last read chapter and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readerHandle: reqStr(),
    lastChapterRead: reqInt(),
    progressPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFromNarou = defineCreateObjectAction({
  objectType: objIngestSubmission,
  apiName: "submit-from-narou",
  displayName: "Submit from Narou",
  description: "Ingests manga content from the Narou platform, creating chapters and validating source integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    submittedAt: reqTs(),
    validationPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
