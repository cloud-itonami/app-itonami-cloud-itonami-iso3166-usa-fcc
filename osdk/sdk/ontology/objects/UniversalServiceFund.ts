import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceNavigationRecord } from './ComplianceNavigationRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace UniversalServiceFund {
  export type PropertyKeys =
    | 'applicationWindowOpen'
    | 'billedEntityId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'fundingRate'
    | 'fundProgram'
    | 'governanceStatus'
    | 'lastDisbursementDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly navigationRecords: $SingleLinkAccessor<ComplianceNavigationRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicationWindowOpen'
     */
    readonly applicationWindowOpen: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BilledEntityId'
     */
    readonly billedEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FundingRate'
     */
    readonly fundingRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FundProgram'
     */
    readonly fundProgram: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastDisbursementDate'
     */
    readonly lastDisbursementDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<UniversalServiceFund, UniversalServiceFund.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UniversalServiceFund.Props = keyof UniversalServiceFund.Props,
  > = $Osdk.Instance<UniversalServiceFund, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UniversalServiceFund.Props = keyof UniversalServiceFund.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UniversalServiceFund extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UniversalServiceFund';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UniversalServiceFund.ObjectSet;
    props: UniversalServiceFund.Props;
    linksType: UniversalServiceFund.Links;
    strictProps: UniversalServiceFund.StrictProps;
    requiredProps: 'entityId';
    apiName: 'UniversalServiceFund';
    description: 'A record tracking USF or E-Rate eligibility, application status, and funding disbursement for telecom service providers.';
    displayName: 'Universal Service Fund';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      navigationRecords: $ObjectMetadata.Link<ComplianceNavigationRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicationWindowOpen'
       */
      applicationWindowOpen: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BilledEntityId'
       */
      billedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FundingRate'
       */
      fundingRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FundProgram'
       */
      fundProgram: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastDisbursementDate'
       */
      lastDisbursementDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.UniversalServiceFund';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const UniversalServiceFund = {
  type: 'object',
  apiName: 'UniversalServiceFund',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UniversalServiceFund',
  },
} satisfies UniversalServiceFund & { internalDoNotUseMetadata: { rid: string } } as UniversalServiceFund;
