<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-fushin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-fushin-v1`
- **Display Name**: Fushin Infrastructure Response Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fushinInfraResponseToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fushinInfraResponseToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `InfrastructureAsset` (PK: `entityId`) — A physical public infrastructure asset (road, bridge, water system, building) tracked for maintenance and repair response.
- `BenchmarkSeed` (PK: `entityId`) — A data seed record ingested from national or global registries to populate comparative infrastructure-response metrics.
- `BenchmarkJurisdiction` (PK: `entityId`) — A geographic jurisdiction (prefecture, state, or country) used as a comparison unit in infrastructure-response benchmarks.
- `ResponseRecord` (PK: `entityId`) — A logged maintenance or repair response event tied to an infrastructure asset, used for performance analysis.
- `SystemDynamicsScenario` (PK: `entityId`) — A simulation scenario modeling infrastructure maintenance feedback loops and long-term system behavior.
- `NamedPartyScenario` (PK: `entityId`) — A scenario involving specific named municipalities or cities for targeted infrastructure-response analysis, gated by council approval.
