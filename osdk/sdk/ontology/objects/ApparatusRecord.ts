import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GearItem } from './GearItem.js';
import type { CrewShiftAssignment } from './CrewShiftAssignment.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { GovernorPolicy } from './GovernorPolicy.js';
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

export namespace ApparatusRecord {
  export type PropertyKeys =
    | 'apparatusDesignation'
    | 'apparatusType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastInspectionDate'
    | 'mileageSinceService'
    | 'nextServiceDue'
    | 'readinessStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gearItems: GearItem.ObjectSet;
    readonly governingPolicies: $SingleLinkAccessor<GovernorPolicy>;
    readonly shiftAssignments: $SingleLinkAccessor<CrewShiftAssignment>;
    readonly supplyOrders: $SingleLinkAccessor<SupplyOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApparatusDesignation'
     */
    readonly apparatusDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApparatusType'
     */
    readonly apparatusType: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MileageSinceService'
     */
    readonly mileageSinceService: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NextServiceDue'
     */
    readonly nextServiceDue: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadinessStatus'
     */
    readonly readinessStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ApparatusRecord, ApparatusRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApparatusRecord.Props = keyof ApparatusRecord.Props,
  > = $Osdk.Instance<ApparatusRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApparatusRecord.Props = keyof ApparatusRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApparatusRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApparatusRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApparatusRecord.ObjectSet;
    props: ApparatusRecord.Props;
    linksType: ApparatusRecord.Links;
    strictProps: ApparatusRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ApparatusRecord';
    description: 'A fire-station vehicle or apparatus (engine, ladder, rescue, tanker) tracked for readiness status, maintenance cycles, and inspection history.';
    displayName: 'Fire Apparatus Record';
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
      gearItems: $ObjectMetadata.Link<GearItem, true>;
      governingPolicies: $ObjectMetadata.Link<GovernorPolicy, false>;
      shiftAssignments: $ObjectMetadata.Link<CrewShiftAssignment, false>;
      supplyOrders: $ObjectMetadata.Link<SupplyOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApparatusDesignation'
       */
      apparatusDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApparatusType'
       */
      apparatusType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MileageSinceService'
       */
      mileageSinceService: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NextServiceDue'
       */
      nextServiceDue: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadinessStatus'
       */
      readinessStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ApparatusRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApparatusRecord = {
  type: 'object',
  apiName: 'ApparatusRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApparatusRecord',
  },
} satisfies ApparatusRecord & { internalDoNotUseMetadata: { rid: string } } as ApparatusRecord;
