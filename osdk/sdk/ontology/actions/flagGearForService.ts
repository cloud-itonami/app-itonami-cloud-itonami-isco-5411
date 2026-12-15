import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagGearForService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedStation: {
      displayName: 'AssignedStation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificationExpiry: {
      displayName: 'CertificationExpiry';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    conditionRating: {
      displayName: 'ConditionRating';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    gearCategory: {
      displayName: 'GearCategory';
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
    lastHydroTest: {
      displayName: 'LastHydroTest';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    serialNumber: {
      displayName: 'SerialNumber';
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
   * Updates conditionRating to 'repairable' and sets nextServiceDue based on manufacturer schedule. Removes isOperational clearance from any linked ApparatusRecord.
   */
  export interface Params {
    readonly assignedStation?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificationExpiry: ActionParam.PrimitiveType<'timestamp'>;

    readonly conditionRating?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gearCategory: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastHydroTest?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly serialNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates conditionRating to 'repairable' and sets nextServiceDue based on manufacturer schedule. Removes isOperational clearance from any linked ApparatusRecord.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagGearForService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagGearForService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates conditionRating to 'repairable' and sets nextServiceDue based on manufacturer schedule. Removes isOperational clearance from any linked ApparatusRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedStation]
 * @param {ActionParam.PrimitiveType<"timestamp">} certificationExpiry
 * @param {ActionParam.PrimitiveType<"string">} [conditionRating]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gearCategory
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHydroTest]
 * @param {ActionParam.PrimitiveType<"string">} serialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagGearForService extends ActionDefinition<flagGearForService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagGearForService';
    description: "Updates conditionRating to 'repairable' and sets nextServiceDue based on manufacturer schedule. Removes isOperational clearance from any linked ApparatusRecord.";
    displayName: 'Flag Gear for Service';
    modifiedEntities: {
      GearItem: {
        created: true;
        modified: false;
      };
    };
    parameters: flagGearForService.ParamsDefinition;
    rid: 'ri.action.flag-gear-for-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-gear-for-service';

    signatures: flagGearForService.Signatures;
  };
  apiName: 'flagGearForService';
  type: 'action';
  unsanitizedApiName: 'flag-gear-for-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagGearForService: flagGearForService = {
  apiName: 'flagGearForService',
  type: 'action',
  unsanitizedApiName: 'flag-gear-for-service',
  osdkMetadata: $osdkMetadata,
};
