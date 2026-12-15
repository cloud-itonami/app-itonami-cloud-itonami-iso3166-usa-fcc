export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-fcc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fcctelecomcompliancenavigation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaFcc" as const;
export const ONTOLOGY_DISPLAY_NAME = "FCC Telecom-Procurement Compliance Navigation" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Federal Communications Commission licensing, equipment-authorization, and universal-service compliance obligations for independent operators in the USA telecom-procurement doma" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fcc-telecom-compliance-navigation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryObligation": "entityId",
  "LicenseCategory": "entityId",
  "EquipmentAuthorization": "entityId",
  "UniversalServiceFund": "entityId",
  "ComplianceNavigationRecord": "entityId",
  "CitationCatalogEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-regulatory-obligation": {
    "objectType": "RegulatoryObligation",
    "primaryKey": "entityId"
  },
  "submit-equipment-authorization": {
    "objectType": "EquipmentAuthorization",
    "primaryKey": "entityId"
  },
  "update-navigation-status": {
    "objectType": "ComplianceNavigationRecord",
    "primaryKey": "entityId"
  },
  "verify-citation-entry": {
    "objectType": "CitationCatalogEntry",
    "primaryKey": "entityId"
  },
  "open-usf-application-window": {
    "objectType": "UniversalServiceFund",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
