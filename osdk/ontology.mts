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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5411 under ADR-2608130100 and ADR-0093.",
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

export const objApparatusRecord = defineObject({
  apiName: "ApparatusRecord",
  displayName: "Fire Apparatus Record",
  pluralDisplayName: "Fire Apparatus Records",
  description: "A fire-station vehicle or apparatus (engine, ladder, rescue, tanker) tracked for readiness status, maintenance cycles, and inspection history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    apparatusDesignation: str(),
    apparatusType: str(),
    readinessStatus: str(),
    lastInspectionDate: ts(),
    nextServiceDue: ts(),
    mileageSinceService: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGearItem = defineObject({
  apiName: "GearItem",
  displayName: "Gear Item",
  pluralDisplayName: "Gear Items",
  description: "Individual piece of personal protective equipment, SCBA, or station gear tracked for inspection, certification, and replacement lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gearCategory: str(),
    serialNumber: str(),
    certificationExpiry: ts(),
    lastHydroTest: ts(),
    conditionRating: str(),
    assignedStation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewShiftAssignment = defineObject({
  apiName: "CrewShiftAssignment",
  displayName: "Crew Shift Assignment",
  pluralDisplayName: "Crew Shift Assignments",
  description: "A scheduled shift block assigning firefighters to a station or apparatus for a defined time window, tracking coverage and fatigue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    assignedApparatus: str(),
    crewSize: int(),
    isStaffed: bool(),
    overtimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrainingRecord = defineObject({
  apiName: "TrainingRecord",
  displayName: "Training Record",
  pluralDisplayName: "Training Records",
  description: "A training event or certification block (drill, live-fire, recertification) linked to crew members and tracked for compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trainingType: str(),
    completionDate: ts(),
    durationHours: dbl(),
    instructorId: str(),
    isCertified: bool(),
    nextRecertDue: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement or restocking order for station consumables, PPE, or apparatus parts, tracking fulfillment and budget compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    itemDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    orderDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance rule enforced by the firestation-governor actor that gates actions and prevents prohibited operational decisions (structure entry, triage, medical treatment, tactical",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    isEnforced: bool(),
    enforcementLevel: str(),
    lastModified: ts(),
    requiresAuditTrail: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApparatusHasGear = defineLink({
  apiName: "apparatusHasGear",
  one: {
    object: objApparatusRecord,
    metadata: {
      apiName: "gearItems",
      displayName: "gearItems",
      pluralDisplayName: "gearItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGearItem,
    metadata: {
      apiName: "mountedApparatus",
      displayName: "mountedApparatus",
      pluralDisplayName: "mountedApparatus",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewShiftCoversApparatus = defineLink({
  apiName: "crewShiftCoversApparatus",
  one: {
    object: objCrewShiftAssignment,
    metadata: {
      apiName: "coveredApparatus",
      displayName: "coveredApparatus",
      pluralDisplayName: "coveredApparatus",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApparatusRecord,
    metadata: {
      apiName: "shiftAssignments",
      displayName: "shiftAssignments",
      pluralDisplayName: "shiftAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrainingRecordForCrewShift = defineLink({
  apiName: "trainingRecordForCrewShift",
  one: {
    object: objTrainingRecord,
    metadata: {
      apiName: "shiftAssignments",
      displayName: "shiftAssignments",
      pluralDisplayName: "shiftAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewShiftAssignment,
    metadata: {
      apiName: "trainingRecords",
      displayName: "trainingRecords",
      pluralDisplayName: "trainingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderForStation = defineLink({
  apiName: "supplyOrderForStation",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supportedApparatus",
      displayName: "supportedApparatus",
      pluralDisplayName: "supportedApparatus",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApparatusRecord,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesAction = defineLink({
  apiName: "governorPolicyGatesAction",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedApparatus",
      displayName: "governedApparatus",
      pluralDisplayName: "governedApparatus",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApparatusRecord,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionMarkApparatusReady = defineCreateObjectAction({
  objectType: objApparatusRecord,
  apiName: "mark-apparatus-ready",
  displayName: "Mark Apparatus Ready",
  description: "Sets readinessStatus to 'ready' and isOperational to true after a completed inspection cycle. Blocked if certificationExpiry on linked GearItems has passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    apparatusDesignation: reqStr(),
    apparatusType: reqStr(),
    readinessStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagGearForService = defineCreateObjectAction({
  objectType: objGearItem,
  apiName: "flag-gear-for-service",
  displayName: "Flag Gear for Service",
  description: "Updates conditionRating to 'repairable' and sets nextServiceDue based on manufacturer schedule. Removes isOperational clearance from any linked ApparatusRecord.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gearCategory: reqStr(),
    serialNumber: reqStr(),
    certificationExpiry: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToShift = defineCreateObjectAction({
  objectType: objCrewShiftAssignment,
  apiName: "assign-crew-to-shift",
  displayName: "Assign Crew to Shift",
  description: "Updates crewSize and isStaffed fields when personnel are assigned. Validates against GovernorPolicy to ensure no tactical-command authority is implied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    assignedApparatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogTrainingCompletion = defineCreateObjectAction({
  objectType: objTrainingRecord,
  apiName: "log-training-completion",
  displayName: "Log Training Completion",
  description: "Records completionDate, durationHours, and isCertified status. Triggers recertification tracking if nextRecertDue is within 90 days.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trainingType: reqStr(),
    completionDate: reqTs(),
    durationHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "approve-supply-order",
  displayName: "Approve Supply Order",
  description: "Marks isFulfilled as true and logs fulfillment timestamp. Requires GovernorPolicy audit trail if requiresAuditTrail is enabled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies enforcementLevel or isEnforced status. All changes are logged to the audit ledger with actor identity from the firestation-governor profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
