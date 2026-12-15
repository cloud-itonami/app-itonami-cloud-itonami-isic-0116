import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logYieldMeasurement {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measuredTonnes: {
      displayName: 'MeasuredTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records an actual yield measurement including tonnage, quality grade, and moisture content for a crop season.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measuredTonnes: ActionParam.PrimitiveType<'double'>;

    readonly moisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an actual yield measurement including tonnage, quality grade, and moisture content for a crop season.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logYieldMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logYieldMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an actual yield measurement including tonnage, quality grade, and moisture content for a crop season.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} measuredTonnes
 * @param {ActionParam.PrimitiveType<"double">} moisturePercent
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logYieldMeasurement extends ActionDefinition<logYieldMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logYieldMeasurement';
    description: 'Records an actual yield measurement including tonnage, quality grade, and moisture content for a crop season.';
    displayName: 'Log Yield Measurement';
    modifiedEntities: {
      YieldRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logYieldMeasurement.ParamsDefinition;
    rid: 'ri.action.log-yield-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-yield-measurement';

    signatures: logYieldMeasurement.Signatures;
  };
  apiName: 'logYieldMeasurement';
  type: 'action';
  unsanitizedApiName: 'log-yield-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const logYieldMeasurement: logYieldMeasurement = {
  apiName: 'logYieldMeasurement',
  type: 'action',
  unsanitizedApiName: 'log-yield-measurement',
  osdkMetadata: $osdkMetadata,
};
