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
    analysisDepth: {
      displayName: 'AnalysisDepth';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    approvalDate: {
      displayName: 'ApprovalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: false;
      type: 'boolean';
    };
    partyName: {
      displayName: 'PartyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioId: {
      displayName: 'ScenarioId';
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
   * Council-gated approval of a named municipality or city scenario per ADR-2608176500.
   */
  export interface Params {
    readonly analysisDepth?: ActionParam.PrimitiveType<'string'> | null;

    readonly approvalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCouncilApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly partyName: ActionParam.PrimitiveType<'string'>;

    readonly scenarioId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Council-gated approval of a named municipality or city scenario per ADR-2608176500.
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
 * Council-gated approval of a named municipality or city scenario per ADR-2608176500.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [analysisDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCouncilApproved
 * @param {ActionParam.PrimitiveType<"string">} partyName
 * @param {ActionParam.PrimitiveType<"string">} scenarioId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveNamedPartyScenario extends ActionDefinition<approveNamedPartyScenario.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveNamedPartyScenario';
    description: 'Council-gated approval of a named municipality or city scenario per ADR-2608176500.';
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
