import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordReadingProgress {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastChapterRead: {
      displayName: 'LastChapterRead';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    lastReadAt: {
      displayName: 'LastReadAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    progressPercent: {
      displayName: 'ProgressPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readerHandle: {
      displayName: 'ReaderHandle';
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
   * Logs a reader's progress through chapters, updating the last read chapter and timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastChapterRead: ActionParam.PrimitiveType<'integer'>;

    readonly lastReadAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly progressPercent: ActionParam.PrimitiveType<'double'>;

    readonly readerHandle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a reader's progress through chapters, updating the last read chapter and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordReadingProgress.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordReadingProgress.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a reader's progress through chapters, updating the last read chapter and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} lastChapterRead
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReadAt]
 * @param {ActionParam.PrimitiveType<"double">} progressPercent
 * @param {ActionParam.PrimitiveType<"string">} readerHandle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordReadingProgress extends ActionDefinition<recordReadingProgress.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordReadingProgress';
    description: "Logs a reader's progress through chapters, updating the last read chapter and timestamp.";
    displayName: 'Record Reading Progress';
    modifiedEntities: {
      ReadingProgress: {
        created: true;
        modified: false;
      };
    };
    parameters: recordReadingProgress.ParamsDefinition;
    rid: 'ri.action.record-reading-progress';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-reading-progress';

    signatures: recordReadingProgress.Signatures;
  };
  apiName: 'recordReadingProgress';
  type: 'action';
  unsanitizedApiName: 'record-reading-progress';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordReadingProgress: recordReadingProgress = {
  apiName: 'recordReadingProgress',
  type: 'action',
  unsanitizedApiName: 'record-reading-progress',
  osdkMetadata: $osdkMetadata,
};
