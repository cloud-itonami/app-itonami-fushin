export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fushin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fushin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fushininfraresponse" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFushin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fushin Infrastructure Response Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public infrastructure maintenance/repair response benchmarking across Japan and global jurisdictions, covering assets, scenarios, benchmarks, and system-dynamics simulation." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "fushinInfraResponseToRepositoryAnchor",
    "fromObject": "InfrastructureAsset",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "fushinInfraResponseToCanonicalParent",
    "fromObject": "InfrastructureAsset",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/fushin-infra-response-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InfrastructureAsset": "entityId",
  "BenchmarkSeed": "entityId",
  "BenchmarkJurisdiction": "entityId",
  "ResponseRecord": "entityId",
  "SystemDynamicsScenario": "entityId",
  "NamedPartyScenario": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-benchmark-seed": {
    "objectType": "BenchmarkSeed",
    "primaryKey": "entityId"
  },
  "update-asset-condition": {
    "objectType": "InfrastructureAsset",
    "primaryKey": "entityId"
  },
  "escalate-response-record": {
    "objectType": "ResponseRecord",
    "primaryKey": "entityId"
  },
  "run-system-dynamics-simulation": {
    "objectType": "SystemDynamicsScenario",
    "primaryKey": "entityId"
  },
  "approve-named-party-scenario": {
    "objectType": "NamedPartyScenario",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
