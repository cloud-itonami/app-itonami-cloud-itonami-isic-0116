import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CropSeason } from './CropSeason.js';
import type { SupplyProcurement } from './SupplyProcurement.js';
import type { GovernorAuditEntry } from './GovernorAuditEntry.js';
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

export namespace FieldOperation {
  export type PropertyKeys =
    | 'costEstimateUsd'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executedDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorDecision'
    | 'operationCode'
    | 'operationType'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cropSeason: $SingleLinkAccessor<CropSeason>;
    readonly governorAuditEntry: $SingleLinkAccessor<GovernorAuditEntry>;
    readonly procurements: SupplyProcurement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CostEstimateUsd'
     */
    readonly costEstimateUsd: $PropType['double'] | undefined;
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
     *   display name: 'ExecutedDate'
     */
    readonly executedDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernorDecision'
     */
    readonly governorDecision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationCode'
     */
    readonly operationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationType'
     */
    readonly operationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FieldOperation, FieldOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldOperation.Props = keyof FieldOperation.Props,
  > = $Osdk.Instance<FieldOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldOperation.Props = keyof FieldOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldOperation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldOperation.ObjectSet;
    props: FieldOperation.Props;
    linksType: FieldOperation.Links;
    strictProps: FieldOperation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FieldOperation';
    description: 'A scheduled or executed field operation (planting, defoliation, retting, harvest) on a crop season, gated by the operations governor.';
    displayName: 'Field Operation';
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
      cropSeason: $ObjectMetadata.Link<CropSeason, false>;
      governorAuditEntry: $ObjectMetadata.Link<GovernorAuditEntry, false>;
      procurements: $ObjectMetadata.Link<SupplyProcurement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CostEstimateUsd'
       */
      costEstimateUsd: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExecutedDate'
       */
      executedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernorDecision'
       */
      governorDecision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationCode'
       */
      operationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationType'
       */
      operationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.FieldOperation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldOperation = {
  type: 'object',
  apiName: 'FieldOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldOperation',
  },
} satisfies FieldOperation & { internalDoNotUseMetadata: { rid: string } } as FieldOperation;
