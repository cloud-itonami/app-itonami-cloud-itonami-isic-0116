import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillSupplyProcurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfillable: {
      displayName: 'IsFulfillable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    poNumber: {
      displayName: 'PoNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procuredAt: {
      displayName: 'ProcuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    unitCostUsd: {
      displayName: 'UnitCostUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a supply procurement record as fulfilled, confirming delivery of procured inputs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfillable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly poNumber: ActionParam.PrimitiveType<'string'>;

    readonly procuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly unitCostUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a supply procurement record as fulfilled, confirming delivery of procured inputs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillSupplyProcurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillSupplyProcurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a supply procurement record as fulfilled, confirming delivery of procured inputs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfillable]
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"string">} poNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [procuredAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"double">} [unitCostUsd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillSupplyProcurement extends ActionDefinition<fulfillSupplyProcurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillSupplyProcurement';
    description: 'Marks a supply procurement record as fulfilled, confirming delivery of procured inputs.';
    displayName: 'Fulfill Supply Procurement';
    modifiedEntities: {
      SupplyProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillSupplyProcurement.ParamsDefinition;
    rid: 'ri.action.fulfill-supply-procurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-supply-procurement';

    signatures: fulfillSupplyProcurement.Signatures;
  };
  apiName: 'fulfillSupplyProcurement';
  type: 'action';
  unsanitizedApiName: 'fulfill-supply-procurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillSupplyProcurement: fulfillSupplyProcurement = {
  apiName: 'fulfillSupplyProcurement',
  type: 'action',
  unsanitizedApiName: 'fulfill-supply-procurement',
  osdkMetadata: $osdkMetadata,
};
