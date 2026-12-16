import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveNamedPartyScenario {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    analysisScope: {
      displayName: 'AnalysisScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isCouncilApproved: {
      displayName: 'IsCouncilApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partyJurisdictionCode: {
      displayName: 'PartyJurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partyName: {
      displayName: 'PartyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewDeadline: {
      displayName: 'ReviewDeadline';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Grant council approval to a named-party scenario, enabling targeted municipality or city infrastructure-response analysis.
   */
  export interface Params {
    readonly analysisScope: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCouncilApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly partyJurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly partyName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grant council approval to a named-party scenario, enabling targeted municipality or city infrastructure-response analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveNamedPartyScenario.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveNamedPartyScenario.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grant council approval to a named-party scenario, enabling targeted municipality or city infrastructure-response analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} analysisScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCouncilApproved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} partyJurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} partyName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveNamedPartyScenario extends ActionDefinition<approveNamedPartyScenario.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveNamedPartyScenario';
    description: 'Grant council approval to a named-party scenario, enabling targeted municipality or city infrastructure-response analysis.';
    displayName: 'Approve Named Party Scenario';
    modifiedEntities: {
      NamedPartyScenario: {
        created: true;
        modified: false;
      };
    };
    parameters: approveNamedPartyScenario.ParamsDefinition;
    rid: 'ri.action.approve-named-party-scenario';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-named-party-scenario';

    signatures: approveNamedPartyScenario.Signatures;
  };
  apiName: 'approveNamedPartyScenario';
  type: 'action';
  unsanitizedApiName: 'approve-named-party-scenario';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveNamedPartyScenario: approveNamedPartyScenario = {
  apiName: 'approveNamedPartyScenario',
  type: 'action',
  unsanitizedApiName: 'approve-named-party-scenario',
  osdkMetadata: $osdkMetadata,
};
