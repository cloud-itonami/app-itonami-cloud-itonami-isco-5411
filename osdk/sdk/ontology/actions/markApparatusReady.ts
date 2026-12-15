import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markApparatusReady {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apparatusDesignation: {
      displayName: 'ApparatusDesignation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    apparatusType: {
      displayName: 'ApparatusType';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mileageSinceService: {
      displayName: 'MileageSinceService';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    nextServiceDue: {
      displayName: 'NextServiceDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    readinessStatus: {
      displayName: 'ReadinessStatus';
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
   * Sets readinessStatus to 'ready' and isOperational to true after a completed inspection cycle. Blocked if certificationExpiry on linked GearItems has passed.
   */
  export interface Params {
    readonly apparatusDesignation: ActionParam.PrimitiveType<'string'>;

    readonly apparatusType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mileageSinceService?: ActionParam.PrimitiveType<'integer'> | null;

    readonly nextServiceDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly readinessStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets readinessStatus to 'ready' and isOperational to true after a completed inspection cycle. Blocked if certificationExpiry on linked GearItems has passed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markApparatusReady.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markApparatusReady.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets readinessStatus to 'ready' and isOperational to true after a completed inspection cycle. Blocked if certificationExpiry on linked GearItems has passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} apparatusDesignation
 * @param {ActionParam.PrimitiveType<"string">} apparatusType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"integer">} [mileageSinceService]
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextServiceDue]
 * @param {ActionParam.PrimitiveType<"string">} readinessStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface markApparatusReady extends ActionDefinition<markApparatusReady.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markApparatusReady';
    description: "Sets readinessStatus to 'ready' and isOperational to true after a completed inspection cycle. Blocked if certificationExpiry on linked GearItems has passed.";
    displayName: 'Mark Apparatus Ready';
    modifiedEntities: {
      ApparatusRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: markApparatusReady.ParamsDefinition;
    rid: 'ri.action.mark-apparatus-ready';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-apparatus-ready';

    signatures: markApparatusReady.Signatures;
  };
  apiName: 'markApparatusReady';
  type: 'action';
  unsanitizedApiName: 'mark-apparatus-ready';
  osdkMetadata: typeof $osdkMetadata;
}

export const markApparatusReady: markApparatusReady = {
  apiName: 'markApparatusReady',
  type: 'action',
  unsanitizedApiName: 'mark-apparatus-ready',
  osdkMetadata: $osdkMetadata,
};
