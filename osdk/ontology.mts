import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFieldPlot = defineObject({
  apiName: "FieldPlot",
  displayName: "Field Plot",
  pluralDisplayName: "Field Plots",
  description: "A registered agricultural plot managed by the farm coordinator, representing a single growing area for a fibre crop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plotCode: str(),
    areaHectares: dbl(),
    soilType: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropSeason = defineObject({
  apiName: "CropSeason",
  displayName: "Crop Season",
  pluralDisplayName: "Crop Seasons",
  description: "A single growing season for a fibre crop on one or more field plots, tracking the lifecycle from planting through harvest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seasonCode: str(),
    cropType: str(),
    plantingDate: ts(),
    harvestDate: ts(),
    expectedYieldTonnes: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldRecord = defineObject({
  apiName: "YieldRecord",
  displayName: "Yield Record",
  pluralDisplayName: "Yield Records",
  description: "A logged yield measurement for a crop season, capturing actual harvest output and quality grade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredTonnes: dbl(),
    qualityGrade: str(),
    moisturePercent: dbl(),
    measuredAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or executed field operation (planting, defoliation, retting, harvest) on a crop season, gated by the operations governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationCode: str(),
    operationType: str(),
    scheduledDate: ts(),
    executedDate: ts(),
    governorDecision: str(),
    costEstimateUsd: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for inputs (seeds, fertiliser, equipment) needed for field operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    poNumber: str(),
    itemDescription: str(),
    quantity: int(),
    unitCostUsd: dbl(),
    procuredAt: ts(),
    isFulfillable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "An immutable audit ledger entry recording a governor decision or phase-gate transition in the fibre-ops pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    phase: str(),
    decision: str(),
    rationale: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFieldPlotHasCropSeason = defineLink({
  apiName: "fieldPlotHasCropSeason",
  one: {
    object: objFieldPlot,
    metadata: {
      apiName: "cropSeasons",
      displayName: "cropSeasons",
      pluralDisplayName: "cropSeasons",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropSeason,
    metadata: {
      apiName: "fieldPlot",
      displayName: "fieldPlot",
      pluralDisplayName: "fieldPlot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropSeasonHasYieldRecord = defineLink({
  apiName: "cropSeasonHasYieldRecord",
  one: {
    object: objCropSeason,
    metadata: {
      apiName: "yieldRecords",
      displayName: "yieldRecords",
      pluralDisplayName: "yieldRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYieldRecord,
    metadata: {
      apiName: "cropSeason",
      displayName: "cropSeason",
      pluralDisplayName: "cropSeason",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCropSeasonHasFieldOperation = defineLink({
  apiName: "cropSeasonHasFieldOperation",
  one: {
    object: objCropSeason,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "cropSeason",
      displayName: "cropSeason",
      pluralDisplayName: "cropSeason",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationRequiresProcurement = defineLink({
  apiName: "fieldOperationRequiresProcurement",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorAuditEntryForFieldOperation = defineLink({
  apiName: "governorAuditEntryForFieldOperation",
  one: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "governorAuditEntry",
      displayName: "governorAuditEntry",
      pluralDisplayName: "governorAuditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFieldPlot = defineCreateObjectAction({
  objectType: objFieldPlot,
  apiName: "register-field-plot",
  displayName: "Register Field Plot",
  description: "Registers a new agricultural field plot into the ontology with area, soil type, and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plotCode: reqStr(),
    areaHectares: reqDbl(),
    soilType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateCropSeason = defineCreateObjectAction({
  objectType: objCropSeason,
  apiName: "initiate-crop-season",
  displayName: "Initiate Crop Season",
  description: "Creates a new crop season record linking a crop type to field plots with planting and harvest dates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seasonCode: reqStr(),
    cropType: reqStr(),
    plantingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogYieldMeasurement = defineCreateObjectAction({
  objectType: objYieldRecord,
  apiName: "log-yield-measurement",
  displayName: "Log Yield Measurement",
  description: "Records an actual yield measurement including tonnage, quality grade, and moisture content for a crop season.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredTonnes: reqDbl(),
    qualityGrade: reqStr(),
    moisturePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Schedules a field operation (planting, defoliation, retting, or harvest) against a crop season with cost estimate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationCode: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorAuditEntry,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records a governor approval decision in the audit ledger for a field operation, capturing rationale and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    phase: reqStr(),
    decision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "fulfill-supply-procurement",
  displayName: "Fulfill Supply Procurement",
  description: "Marks a supply procurement record as fulfilled, confirming delivery of procured inputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    poNumber: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
