import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateCropSeason {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropType: {
      displayName: 'CropType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    expectedYieldTonnes: {
      displayName: 'ExpectedYieldTonnes';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    plantingDate: {
      displayName: 'PlantingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    seasonCode: {
      displayName: 'SeasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Creates a new crop season record linking a crop type to field plots with planting and harvest dates.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedYieldTonnes?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly plantingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly seasonCode: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new crop season record linking a crop type to field plots with planting and harvest dates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateCropSeason.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateCropSeason.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new crop season record linking a crop type to field plots with planting and harvest dates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [expectedYieldTonnes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [harvestDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} plantingDate
 * @param {ActionParam.PrimitiveType<"string">} seasonCode
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateCropSeason extends ActionDefinition<initiateCropSeason.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateCropSeason';
    description: 'Creates a new crop season record linking a crop type to field plots with planting and harvest dates.';
    displayName: 'Initiate Crop Season';
    modifiedEntities: {
      CropSeason: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateCropSeason.ParamsDefinition;
    rid: 'ri.action.initiate-crop-season';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-crop-season';

    signatures: initiateCropSeason.Signatures;
  };
  apiName: 'initiateCropSeason';
  type: 'action';
  unsanitizedApiName: 'initiate-crop-season';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateCropSeason: initiateCropSeason = {
  apiName: 'initiateCropSeason',
  type: 'action',
  unsanitizedApiName: 'initiate-crop-season',
  osdkMetadata: $osdkMetadata,
};
