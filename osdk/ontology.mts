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
  description: "Common governed interface for cloud-itonami/app-itonami-fushin under ADR-2608130100 and ADR-0093.",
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

export const objInfrastructureAsset = defineObject({
  apiName: "InfrastructureAsset",
  displayName: "Infrastructure Asset",
  pluralDisplayName: "Infrastructure Assets",
  description: "A physical public infrastructure asset (road, bridge, water system, building) tracked for maintenance and repair response.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetId: str(),
    assetType: str(),
    jurisdictionCode: str(),
    conditionScore: dbl(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResponseRecord = defineObject({
  apiName: "ResponseRecord",
  displayName: "Response Record",
  pluralDisplayName: "Response Records",
  description: "A logged maintenance or repair response event for an infrastructure asset, capturing timing and outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    responseId: str(),
    responseDays: int(),
    responseStatus: str(),
    costYen: dbl(),
    initiatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkJurisdiction = defineObject({
  apiName: "BenchmarkJurisdiction",
  displayName: "Benchmark Jurisdiction",
  pluralDisplayName: "Benchmark Jurisdictions",
  description: "A geographic or administrative unit (country, prefecture, state) used as a comparison scope in the fushin benchmark.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionId: str(),
    jurisdictionName: str(),
    scopeLevel: str(),
    populationCount: int(),
    benchmarkSeedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSystemDynamicsScenario = defineObject({
  apiName: "SystemDynamicsScenario",
  displayName: "System Dynamics Scenario",
  pluralDisplayName: "System Dynamics Scenarios",
  description: "A scenario actor modeling how a cohort of faster-responding jurisdictions propagates through the system-dynamics simulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioId: str(),
    cohortSize: int(),
    responseSpeedupFactor: dbl(),
    simulationStart: ts(),
    isGlobalScope: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNamedPartyScenario = defineObject({
  apiName: "NamedPartyScenario",
  displayName: "Named Party Scenario",
  pluralDisplayName: "Named Party Scenarios",
  description: "A scenario actor for analyzing specific named municipalities or cities, gated by council approval per ADR-2608176500.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioId: str(),
    partyName: str(),
    isCouncilApproved: bool(),
    approvalDate: ts(),
    analysisDepth: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBenchmarkSeed = defineObject({
  apiName: "BenchmarkSeed",
  displayName: "Benchmark Seed",
  pluralDisplayName: "Benchmark Seeds",
  description: "A seed data record ingested into the fushin benchmark registry, representing a single jurisdiction-level data point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seedId: str(),
    sourceRegistry: str(),
    permitProcessingDays: int(),
    ingestedAt: ts(),
    dataQualityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssetResponseRecord = defineLink({
  apiName: "assetResponseRecord",
  one: {
    object: objInfrastructureAsset,
    metadata: {
      apiName: "responseRecords",
      displayName: "responseRecords",
      pluralDisplayName: "responseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResponseRecord,
    metadata: {
      apiName: "asset",
      displayName: "asset",
      pluralDisplayName: "asset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionBenchmarkSeed = defineLink({
  apiName: "jurisdictionBenchmarkSeed",
  one: {
    object: objBenchmarkJurisdiction,
    metadata: {
      apiName: "benchmarkSeeds",
      displayName: "benchmarkSeeds",
      pluralDisplayName: "benchmarkSeeds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkSeed,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionSystemDynamicsScenario = defineLink({
  apiName: "jurisdictionSystemDynamicsScenario",
  one: {
    object: objBenchmarkJurisdiction,
    metadata: {
      apiName: "systemDynamicsScenarios",
      displayName: "systemDynamicsScenarios",
      pluralDisplayName: "systemDynamicsScenarios",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSystemDynamicsScenario,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNamedPartyScenarioJurisdiction = defineLink({
  apiName: "namedPartyScenarioJurisdiction",
  one: {
    object: objBenchmarkJurisdiction,
    metadata: {
      apiName: "namedPartyScenarios",
      displayName: "namedPartyScenarios",
      pluralDisplayName: "namedPartyScenarios",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNamedPartyScenario,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBenchmarkSeedResponseRecord = defineLink({
  apiName: "benchmarkSeedResponseRecord",
  one: {
    object: objBenchmarkSeed,
    metadata: {
      apiName: "responseRecords",
      displayName: "responseRecords",
      pluralDisplayName: "responseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResponseRecord,
    metadata: {
      apiName: "benchmarkSeed",
      displayName: "benchmarkSeed",
      pluralDisplayName: "benchmarkSeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestBenchmarkSeed = defineCreateObjectAction({
  objectType: objBenchmarkSeed,
  apiName: "ingest-benchmark-seed",
  displayName: "Ingest Benchmark Seed",
  description: "Ingest a new benchmark seed record from a registry source into the fushin benchmark dataset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seedId: reqStr(),
    sourceRegistry: reqStr(),
    permitProcessingDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveNamedPartyScenario = defineCreateObjectAction({
  objectType: objNamedPartyScenario,
  apiName: "approve-named-party-scenario",
  displayName: "Approve Named Party Scenario",
  description: "Council-gated approval of a named municipality or city scenario per ADR-2608176500.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioId: reqStr(),
    partyName: reqStr(),
    isCouncilApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSystemDynamicsSimulation = defineCreateObjectAction({
  objectType: objSystemDynamicsScenario,
  apiName: "run-system-dynamics-simulation",
  displayName: "Run System Dynamics Simulation",
  description: "Execute a system-dynamics simulation for a faster-response cohort scenario.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioId: reqStr(),
    cohortSize: reqInt(),
    responseSpeedupFactor: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAssetCondition = defineCreateObjectAction({
  objectType: objInfrastructureAsset,
  apiName: "update-asset-condition",
  displayName: "Update Asset Condition",
  description: "Update the condition score and last inspection date for an infrastructure asset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetId: reqStr(),
    assetType: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateResponseRecord = defineCreateObjectAction({
  objectType: objResponseRecord,
  apiName: "escalate-response-record",
  displayName: "Escalate Response Record",
  description: "Escalate a pending or in-progress response record for jurisdictional review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    responseId: reqStr(),
    responseDays: reqInt(),
    responseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
