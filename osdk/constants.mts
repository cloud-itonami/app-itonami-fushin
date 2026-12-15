export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fushin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fushin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fushininfraresponse" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFushin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fushin Infrastructure Response Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public infrastructure maintenance and repair response benchmarking across Japan and global jurisdictions, with system-dynamics scenario modeling for faster-response cohorts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "ResponseRecord": "entityId",
  "BenchmarkJurisdiction": "entityId",
  "SystemDynamicsScenario": "entityId",
  "NamedPartyScenario": "entityId",
  "BenchmarkSeed": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-benchmark-seed": {
    "objectType": "BenchmarkSeed",
    "primaryKey": "entityId"
  },
  "approve-named-party-scenario": {
    "objectType": "NamedPartyScenario",
    "primaryKey": "entityId"
  },
  "run-system-dynamics-simulation": {
    "objectType": "SystemDynamicsScenario",
    "primaryKey": "entityId"
  },
  "update-asset-condition": {
    "objectType": "InfrastructureAsset",
    "primaryKey": "entityId"
  },
  "escalate-response-record": {
    "objectType": "ResponseRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
