import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateResponseRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    costYen: {
      displayName: 'CostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    responseDays: {
      displayName: 'ResponseDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    responseId: {
      displayName: 'ResponseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseStatus: {
      displayName: 'ResponseStatus';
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
   * Escalate a pending or in-progress response record for jurisdictional review.
   */
  export interface Params {
    readonly costYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly responseDays: ActionParam.PrimitiveType<'integer'>;

    readonly responseId: ActionParam.PrimitiveType<'string'>;

    readonly responseStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a pending or in-progress response record for jurisdictional review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateResponseRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateResponseRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a pending or in-progress response record for jurisdictional review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [costYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} responseDays
 * @param {ActionParam.PrimitiveType<"string">} responseId
 * @param {ActionParam.PrimitiveType<"string">} responseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateResponseRecord extends ActionDefinition<escalateResponseRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateResponseRecord';
    description: 'Escalate a pending or in-progress response record for jurisdictional review.';
    displayName: 'Escalate Response Record';
    modifiedEntities: {
      ResponseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateResponseRecord.ParamsDefinition;
    rid: 'ri.action.escalate-response-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-response-record';

    signatures: escalateResponseRecord.Signatures;
  };
  apiName: 'escalateResponseRecord';
  type: 'action';
  unsanitizedApiName: 'escalate-response-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateResponseRecord: escalateResponseRecord = {
  apiName: 'escalateResponseRecord',
  type: 'action',
  unsanitizedApiName: 'escalate-response-record',
  osdkMetadata: $osdkMetadata,
};
