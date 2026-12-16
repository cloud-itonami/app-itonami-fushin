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
    assetType: str(),
    jurisdictionCode: str(),
    conditionScore: dbl(),
    lastInspectionDate: ts(),
    repairUrgency: str(),
    isOperational: bool(),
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

export const objBenchmarkSeed = defineObject({
  apiName: "BenchmarkSeed",
  displayName: "Benchmark Seed",
  pluralDisplayName: "Benchmark Seeds",
  description: "A data seed record ingested from national or global registries to populate comparative infrastructure-response metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRegistry: str(),
    jurisdictionScope: str(),
    metricCount: int(),
    ingestedAt: ts(),
    isGlobalScope: bool(),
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

export const objBenchmarkJurisdiction = defineObject({
  apiName: "BenchmarkJurisdiction",
  displayName: "Benchmark Jurisdiction",
  pluralDisplayName: "Benchmark Jurisdictions",
  description: "A geographic jurisdiction (prefecture, state, or country) used as a comparison unit in infrastructure-response benchmarks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionName: str(),
    jurisdictionLevel: str(),
    parentJurisdictionId: str(),
    populationEstimate: int(),
    permitProcessingDays: dbl(),
    responseGapIndex: dbl(),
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

export const objResponseRecord = defineObject({
  apiName: "ResponseRecord",
  displayName: "Response Record",
  pluralDisplayName: "Response Records",
  description: "A logged maintenance or repair response event tied to an infrastructure asset, used for performance analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    responseType: str(),
    responseDurationHours: dbl(),
    costEstimate: dbl(),
    completedAt: ts(),
    escalationLevel: str(),
    isEscalated: bool(),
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

export const objSystemDynamicsScenario = defineObject({
  apiName: "SystemDynamicsScenario",
  displayName: "System Dynamics Scenario",
  pluralDisplayName: "System Dynamics Scenarios",
  description: "A simulation scenario modeling infrastructure maintenance feedback loops and long-term system behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioName: str(),
    simulationHorizonYears: int(),
    feedbackLoopCount: int(),
    lastRunAt: ts(),
    convergenceScore: dbl(),
    isApproved: bool(),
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

export const objNamedPartyScenario = defineObject({
  apiName: "NamedPartyScenario",
  displayName: "Named Party Scenario",
  pluralDisplayName: "Named Party Scenarios",
  description: "A scenario involving specific named municipalities or cities for targeted infrastructure-response analysis, gated by council approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partyName: str(),
    partyJurisdictionCode: str(),
    analysisScope: str(),
    approvedAt: ts(),
    isCouncilApproved: bool(),
    reviewDeadline: ts(),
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

export const linkAssetResponseRecords = defineLink({
  apiName: "assetResponseRecords",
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

export const linkJurisdictionBenchmarkSeeds = defineLink({
  apiName: "jurisdictionBenchmarkSeeds",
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

export const linkScenarioSystemDynamics = defineLink({
  apiName: "scenarioSystemDynamics",
  one: {
    object: objSystemDynamicsScenario,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkJurisdiction,
    metadata: {
      apiName: "scenario",
      displayName: "scenario",
      pluralDisplayName: "scenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNamedPartyJurisdiction = defineLink({
  apiName: "namedPartyJurisdiction",
  one: {
    object: objNamedPartyScenario,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenchmarkJurisdiction,
    metadata: {
      apiName: "namedPartyScenarios",
      displayName: "namedPartyScenarios",
      pluralDisplayName: "namedPartyScenarios",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNamedPartyResponseRecords = defineLink({
  apiName: "namedPartyResponseRecords",
  one: {
    object: objNamedPartyScenario,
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
      apiName: "namedPartyScenarios",
      displayName: "namedPartyScenarios",
      pluralDisplayName: "namedPartyScenarios",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fushinInfraResponseToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fushinInfraResponseGovernedRecords",
      displayName: "fushinInfraResponseGovernedRecords",
      pluralDisplayName: "fushinInfraResponseGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureAsset,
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
  apiName: "fushinInfraResponseToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fushinInfraResponseDomainItems",
      displayName: "fushinInfraResponseDomainItems",
      pluralDisplayName: "fushinInfraResponseDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInfrastructureAsset,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestBenchmarkSeed = defineCreateObjectAction({
  objectType: objBenchmarkSeed,
  apiName: "ingest-benchmark-seed",
  displayName: "Ingest Benchmark Seed",
  description: "Ingest a new benchmark seed record from a national or global registry source, computing the validation digest and setting initial scope flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRegistry: reqStr(),
    jurisdictionScope: reqStr(),
    metricCount: reqInt(),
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
  description: "Update the condition score and repair urgency of an infrastructure asset following a field inspection or assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetType: reqStr(),
    jurisdictionCode: reqStr(),
    conditionScore: reqDbl(),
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
  description: "Escalate a response record to a higher review tier when response duration or cost exceeds threshold parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    responseType: reqStr(),
    responseDurationHours: reqDbl(),
    costEstimate: reqDbl(),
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
  description: "Execute a system-dynamics simulation run for the specified scenario, updating the convergence score and last-run timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioName: reqStr(),
    simulationHorizonYears: reqInt(),
    feedbackLoopCount: reqInt(),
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
  description: "Grant council approval to a named-party scenario, enabling targeted municipality or city infrastructure-response analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partyName: reqStr(),
    partyJurisdictionCode: reqStr(),
    analysisScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
