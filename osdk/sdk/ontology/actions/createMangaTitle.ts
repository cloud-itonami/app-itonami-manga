import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMangaTitle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorHandle: {
      displayName: 'AuthorHandle';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    narouId: {
      displayName: 'NarouId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titleName: {
      displayName: 'TitleName';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Registers a new manga title in the publishing workflow with author handle and initial metadata.
   */
  export interface Params {
    readonly authorHandle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly narouId: ActionParam.PrimitiveType<'string'>;

    readonly titleName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new manga title in the publishing workflow with author handle and initial metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMangaTitle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMangaTitle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new manga title in the publishing workflow with author handle and initial metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorHandle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} narouId
 * @param {ActionParam.PrimitiveType<"string">} titleName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createMangaTitle extends ActionDefinition<createMangaTitle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMangaTitle';
    description: 'Registers a new manga title in the publishing workflow with author handle and initial metadata.';
    displayName: 'Create Manga Title';
    modifiedEntities: {
      MangaTitle: {
        created: true;
        modified: false;
      };
    };
    parameters: createMangaTitle.ParamsDefinition;
    rid: 'ri.action.create-manga-title';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-manga-title';

    signatures: createMangaTitle.Signatures;
  };
  apiName: 'createMangaTitle';
  type: 'action';
  unsanitizedApiName: 'create-manga-title';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMangaTitle: createMangaTitle = {
  apiName: 'createMangaTitle',
  type: 'action',
  unsanitizedApiName: 'create-manga-title',
  osdkMetadata: $osdkMetadata,
};
