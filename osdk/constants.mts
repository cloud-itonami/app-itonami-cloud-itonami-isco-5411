export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-541-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.firestationequipmentreadinesslogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fire Station Equipment Readiness & Administrative-Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 5411 (Firefighters) covering apparatus readiness, gear tracking, crew scheduling, training records, and supply coordination under a governor-gated actor that never decides structu" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/firestation-equipment-readiness-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ApparatusRecord": "entityId",
  "GearItem": "entityId",
  "CrewShiftAssignment": "entityId",
  "TrainingRecord": "entityId",
  "SupplyOrder": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "mark-apparatus-ready": {
    "objectType": "ApparatusRecord",
    "primaryKey": "entityId"
  },
  "flag-gear-for-service": {
    "objectType": "GearItem",
    "primaryKey": "entityId"
  },
  "assign-crew-to-shift": {
    "objectType": "CrewShiftAssignment",
    "primaryKey": "entityId"
  },
  "log-training-completion": {
    "objectType": "TrainingRecord",
    "primaryKey": "entityId"
  },
  "approve-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
