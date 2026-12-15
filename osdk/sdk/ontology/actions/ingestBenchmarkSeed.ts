import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestBenchmarkSeed {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataQualityScore: {
      displayName: 'DataQualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    permitProcessingDays: {
      displayName: 'PermitProcessingDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    seedId: {
      displayName: 'SeedId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRegistry: {
      displayName: 'SourceRegistry';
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
   * Ingest a new benchmark seed record from a registry source into the fushin benchmark dataset.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataQualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly permitProcessingDays: ActionParam.PrimitiveType<'integer'>;

    readonly seedId: ActionParam.PrimitiveType<'string'>;

    readonly sourceRegistry: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new benchmark seed record from a registry source into the fushin benchmark dataset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestBenchmarkSeed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestBenchmarkSeed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new benchmark seed record from a registry source into the fushin benchmark dataset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [dataQualityScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"integer">} permitProcessingDays
 * @param {ActionParam.PrimitiveType<"string">} seedId
 * @param {ActionParam.PrimitiveType<"string">} sourceRegistry
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestBenchmarkSeed extends ActionDefinition<ingestBenchmarkSeed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestBenchmarkSeed';
    description: 'Ingest a new benchmark seed record from a registry source into the fushin benchmark dataset.';
    displayName: 'Ingest Benchmark Seed';
    modifiedEntities: {
      BenchmarkSeed: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestBenchmarkSeed.ParamsDefinition;
    rid: 'ri.action.ingest-benchmark-seed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-benchmark-seed';

    signatures: ingestBenchmarkSeed.Signatures;
  };
  apiName: 'ingestBenchmarkSeed';
  type: 'action';
  unsanitizedApiName: 'ingest-benchmark-seed';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestBenchmarkSeed: ingestBenchmarkSeed = {
  apiName: 'ingestBenchmarkSeed',
  type: 'action',
  unsanitizedApiName: 'ingest-benchmark-seed',
  osdkMetadata: $osdkMetadata,
};
