import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMangaTitle = defineObject({
  apiName: "MangaTitle",
  displayName: "Manga Title",
  pluralDisplayName: "Manga Titles",
  description: "A manga work registered in the publishing workflow, serving as the root entity for chapters and tags.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    titleName: str(),
    authorName: str(),
    genreCategory: str(),
    publicationStatus: str(),
    isSerialized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangaChapter = defineObject({
  apiName: "MangaChapter",
  displayName: "Manga Chapter",
  pluralDisplayName: "Manga Chapters",
  description: "An individual chapter belonging to a manga title, tracking its publication lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chapterNumber: int(),
    chapterTitle: str(),
    pageCount: int(),
    publicationDate: ts(),
    chapterStatus: str(),
    wordCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMangaTag = defineObject({
  apiName: "MangaTag",
  displayName: "Manga Tag",
  pluralDisplayName: "Manga Tags",
  description: "A classification tag that can be applied to manga titles for discovery and categorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tagName: str(),
    tagCategory: str(),
    usageCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIngestSubmission = defineObject({
  apiName: "IngestSubmission",
  displayName: "Ingest Submission",
  pluralDisplayName: "Ingest Submissions",
  description: "A submission record for manga content ingested from external sources such as Narou.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePlatform: str(),
    sourceUrl: str(),
    submissionStatus: str(),
    submittedAt: ts(),
    reviewedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadingProgress = defineObject({
  apiName: "ReadingProgress",
  displayName: "Reading Progress",
  pluralDisplayName: "Reading Progresses",
  description: "A record tracking a reader's progress through manga chapters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readerId: str(),
    lastReadChapter: int(),
    completionPercentage: dbl(),
    lastReadAt: ts(),
    totalSessions: int(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "titleRef",
      displayName: "titleRef",
      pluralDisplayName: "titleRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTitleCarriesTags = defineLink({
  apiName: "titleCarriesTags",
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
      apiName: "titleRef",
      displayName: "titleRef",
      pluralDisplayName: "titleRef",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestYieldsTitle = defineLink({
  apiName: "ingestYieldsTitle",
  one: {
    object: objIngestSubmission,
    metadata: {
      apiName: "producedTitles",
      displayName: "producedTitles",
      pluralDisplayName: "producedTitles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaTitle,
    metadata: {
      apiName: "sourceSubmission",
      displayName: "sourceSubmission",
      pluralDisplayName: "sourceSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReaderTracksTitle = defineLink({
  apiName: "readerTracksTitle",
  one: {
    object: objReadingProgress,
    metadata: {
      apiName: "trackedTitles",
      displayName: "trackedTitles",
      pluralDisplayName: "trackedTitles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaTitle,
    metadata: {
      apiName: "progressRecord",
      displayName: "progressRecord",
      pluralDisplayName: "progressRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChapterHasProgress = defineLink({
  apiName: "chapterHasProgress",
  one: {
    object: objMangaChapter,
    metadata: {
      apiName: "progressRecords",
      displayName: "progressRecords",
      pluralDisplayName: "progressRecords",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "mangaPublishingWorkflowToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mangaPublishingWorkflowGovernedRecords",
      displayName: "mangaPublishingWorkflowGovernedRecords",
      pluralDisplayName: "mangaPublishingWorkflowGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaTitle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mangaPublishingWorkflowToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mangaPublishingWorkflowDomainItems",
      displayName: "mangaPublishingWorkflowDomainItems",
      pluralDisplayName: "mangaPublishingWorkflowDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMangaTitle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateMangaTitle = defineCreateObjectAction({
  objectType: objMangaTitle,
  apiName: "create-manga-title",
  displayName: "Create Manga Title",
  description: "Registers a new manga title in the publishing workflow with required metadata including title name, author, and genre.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    titleName: reqStr(),
    authorName: reqStr(),
    genreCategory: reqStr(),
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
  description: "Transitions a manga chapter from draft status to published, recording the publication date and updating the parent title's serialization status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    chapterTitle: reqStr(),
    pageCount: reqInt(),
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
  description: "Associates a classification tag with a manga title to improve discoverability and categorization.",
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

export const actionSubmitFromNarou = defineCreateObjectAction({
  objectType: objIngestSubmission,
  apiName: "submit-from-narou",
  displayName: "Submit From Narou",
  description: "Creates an ingest submission record for manga content sourced from the Narou platform, initiating the validation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourcePlatform: reqStr(),
    sourceUrl: reqStr(),
    submissionStatus: reqStr(),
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
  description: "Logs a reader's reading session, updating the last read chapter, completion percentage, and session count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readerId: reqStr(),
    lastReadChapter: reqInt(),
    completionPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateChapterStatus = defineCreateObjectAction({
  objectType: objMangaChapter,
  apiName: "update-chapter-status",
  displayName: "Update Chapter Status",
  description: "Updates the publication status of a manga chapter, supporting transitions between draft, published, and withdrawn states.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chapterNumber: reqInt(),
    chapterTitle: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
