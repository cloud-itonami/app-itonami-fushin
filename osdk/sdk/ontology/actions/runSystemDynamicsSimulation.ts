import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSystemDynamicsSimulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cohortSize: {
      displayName: 'CohortSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isGlobalScope: {
      displayName: 'IsGlobalScope';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseSpeedupFactor: {
      displayName: 'ResponseSpeedupFactor';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scenarioId: {
      displayName: 'ScenarioId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    simulationStart: {
      displayName: 'SimulationStart';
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
   * Execute a system-dynamics simulation for a faster-response cohort scenario.
   */
  export interface Params {
    readonly cohortSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGlobalScope?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseSpeedupFactor: ActionParam.PrimitiveType<'double'>;

    readonly scenarioId: ActionParam.PrimitiveType<'string'>;

    readonly simulationStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a system-dynamics simulation for a faster-response cohort scenario.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSystemDynamicsSimulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSystemDynamicsSimulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a system-dynamics simulation for a faster-response cohort scenario.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cohortSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGlobalScope]
 * @param {ActionParam.PrimitiveType<"double">} responseSpeedupFactor
 * @param {ActionParam.PrimitiveType<"string">} scenarioId
 * @param {ActionParam.PrimitiveType<"timestamp">} [simulationStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSystemDynamicsSimulation extends ActionDefinition<runSystemDynamicsSimulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSystemDynamicsSimulation';
    description: 'Execute a system-dynamics simulation for a faster-response cohort scenario.';
    displayName: 'Run System Dynamics Simulation';
    modifiedEntities: {
      SystemDynamicsScenario: {
        created: true;
        modified: false;
      };
    };
    parameters: runSystemDynamicsSimulation.ParamsDefinition;
    rid: 'ri.action.run-system-dynamics-simulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-system-dynamics-simulation';

    signatures: runSystemDynamicsSimulation.Signatures;
  };
  apiName: 'runSystemDynamicsSimulation';
  type: 'action';
  unsanitizedApiName: 'run-system-dynamics-simulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSystemDynamicsSimulation: runSystemDynamicsSimulation = {
  apiName: 'runSystemDynamicsSimulation',
  type: 'action',
  unsanitizedApiName: 'run-system-dynamics-simulation',
  osdkMetadata: $osdkMetadata,
};
