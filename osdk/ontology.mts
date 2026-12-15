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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-fcc under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryObligation = defineObject({
  apiName: "RegulatoryObligation",
  displayName: "Regulatory Obligation",
  pluralDisplayName: "Regulatory Obligations",
  description: "A specific compliance requirement imposed by the FCC or derived from statute, codified in the eCFR or FCC rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cfrTitle: str(),
    cfrPart: str(),
    cfrSection: str(),
    obligationText: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicenseCategory = defineObject({
  apiName: "LicenseCategory",
  displayName: "License Category",
  pluralDisplayName: "License Categorys",
  description: "A classification of FCC license or authorization type applicable to telecom equipment or service provision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fccFormNumber: str(),
    serviceClass: str(),
    categoryName: str(),
    processingDays: int(),
    requiresFee: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAuthorization = defineObject({
  apiName: "EquipmentAuthorization",
  displayName: "Equipment Authorization",
  pluralDisplayName: "Equipment Authorizations",
  description: "An FCC equipment authorization record covering certification, SDoC, or experimental licensing for RF devices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fccGranteeCode: str(),
    authorizationType: str(),
    testLabId: str(),
    grantDate: ts(),
    expirationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUniversalServiceFund = defineObject({
  apiName: "UniversalServiceFund",
  displayName: "Universal Service Fund",
  pluralDisplayName: "Universal Service Funds",
  description: "A record tracking USF or E-Rate eligibility, application status, and funding disbursement for telecom service providers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    billedEntityId: str(),
    fundProgram: str(),
    fundingRate: dbl(),
    applicationWindowOpen: bool(),
    lastDisbursementDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceNavigationRecord = defineObject({
  apiName: "ComplianceNavigationRecord",
  displayName: "Compliance Navigation Record",
  pluralDisplayName: "Compliance Navigation Records",
  description: "An operator-level record tracking progress through FCC compliance obligations, including status, evidence, and audit trail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorEntityId: str(),
    status: str(),
    evidenceUrl: str(),
    lastUpdated: ts(),
    auditTrailCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationCatalogEntry = defineObject({
  apiName: "CitationCatalogEntry",
  displayName: "Citation Catalog Entry",
  pluralDisplayName: "Citation Catalog Entrys",
  description: "A verified citation to an official FCC or eCFR source, used to ground regulatory obligations in authoritative references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    sourceTitle: str(),
    retrievedDate: ts(),
    verificationStatus: str(),
    citationHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkObligationRequiresLicense = defineLink({
  apiName: "obligationRequiresLicense",
  one: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "licenseCategories",
      displayName: "licenseCategories",
      pluralDisplayName: "licenseCategories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseCategory,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLicenseCoversEquipment = defineLink({
  apiName: "licenseCoversEquipment",
  one: {
    object: objLicenseCategory,
    metadata: {
      apiName: "equipmentAuthorizations",
      displayName: "equipmentAuthorizations",
      pluralDisplayName: "equipmentAuthorizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentAuthorization,
    metadata: {
      apiName: "licenseCategory",
      displayName: "licenseCategory",
      pluralDisplayName: "licenseCategory",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNavigationTracksObligation = defineLink({
  apiName: "navigationTracksObligation",
  one: {
    object: objComplianceNavigationRecord,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "navigationRecords",
      displayName: "navigationRecords",
      pluralDisplayName: "navigationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationCitesSource = defineLink({
  apiName: "obligationCitesSource",
  one: {
    object: objRegulatoryObligation,
    metadata: {
      apiName: "citationEntries",
      displayName: "citationEntries",
      pluralDisplayName: "citationEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationCatalogEntry,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNavigationCoversFund = defineLink({
  apiName: "navigationCoversFund",
  one: {
    object: objComplianceNavigationRecord,
    metadata: {
      apiName: "universalServiceFunds",
      displayName: "universalServiceFunds",
      pluralDisplayName: "universalServiceFunds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUniversalServiceFund,
    metadata: {
      apiName: "navigationRecords",
      displayName: "navigationRecords",
      pluralDisplayName: "navigationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRegulatoryObligation = defineCreateObjectAction({
  objectType: objRegulatoryObligation,
  apiName: "register-regulatory-obligation",
  displayName: "Register Regulatory Obligation",
  description: "Create a new regulatory obligation record from a verified eCFR or FCC rule citation, linking it to the citation catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cfrTitle: reqStr(),
    cfrPart: reqStr(),
    cfrSection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEquipmentAuthorization = defineCreateObjectAction({
  objectType: objEquipmentAuthorization,
  apiName: "submit-equipment-authorization",
  displayName: "Submit Equipment Authorization",
  description: "Record a new FCC equipment authorization submission with test lab reference and grantee code assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fccGranteeCode: reqStr(),
    authorizationType: reqStr(),
    testLabId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateNavigationStatus = defineCreateObjectAction({
  objectType: objComplianceNavigationRecord,
  apiName: "update-navigation-status",
  displayName: "Update Navigation Status",
  description: "Advance or revise the compliance status of a navigation record, appending an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorEntityId: reqStr(),
    status: reqStr(),
    evidenceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCitationEntry = defineCreateObjectAction({
  objectType: objCitationCatalogEntry,
  apiName: "verify-citation-entry",
  displayName: "Verify Citation Entry",
  description: "Re-verify a citation against the live eCFR API, updating the verification status and content hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    sourceTitle: reqStr(),
    retrievedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenUsfApplicationWindow = defineCreateObjectAction({
  objectType: objUniversalServiceFund,
  apiName: "open-usf-application-window",
  displayName: "Open USF Application Window",
  description: "Mark the current E-Rate or USF application window as open for a given fund program and billing entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    billedEntityId: reqStr(),
    fundProgram: reqStr(),
    fundingRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
