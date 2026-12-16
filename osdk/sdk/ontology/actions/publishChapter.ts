import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishChapter {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chapterNumber: {
      displayName: 'ChapterNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    chapterStatus: {
      displayName: 'ChapterStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chapterTitle: {
      displayName: 'ChapterTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Transitions a manga chapter from draft status to published, recording the publication date and updating the parent title's serialization status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chapterNumber: ActionParam.PrimitiveType<'integer'>;

    readonly chapterStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly chapterTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a manga chapter from draft status to published, recording the publication date and updating the parent title's serialization status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishChapter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishChapter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a manga chapter from draft status to published, recording the publication date and updating the parent title's serialization status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} chapterNumber
 * @param {ActionParam.PrimitiveType<"string">} [chapterStatus]
 * @param {ActionParam.PrimitiveType<"string">} chapterTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [wordCount]
 */
export interface publishChapter extends ActionDefinition<publishChapter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishChapter';
    description: "Transitions a manga chapter from draft status to published, recording the publication date and updating the parent title's serialization status.";
    displayName: 'Publish Chapter';
    modifiedEntities: {
      MangaChapter: {
        created: true;
        modified: false;
      };
    };
    parameters: publishChapter.ParamsDefinition;
    rid: 'ri.action.publish-chapter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-chapter';

    signatures: publishChapter.Signatures;
  };
  apiName: 'publishChapter';
  type: 'action';
  unsanitizedApiName: 'publish-chapter';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishChapter: publishChapter = {
  apiName: 'publishChapter',
  type: 'action',
  unsanitizedApiName: 'publish-chapter',
  osdkMetadata: $osdkMetadata,
};
