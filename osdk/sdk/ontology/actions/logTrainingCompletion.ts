import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logTrainingCompletion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completionDate: {
      displayName: 'CompletionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationHours: {
      displayName: 'DurationHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    instructorId: {
      displayName: 'InstructorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nextRecertDue: {
      displayName: 'NextRecertDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    trainingType: {
      displayName: 'TrainingType';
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
   * Records completionDate, durationHours, and isCertified status. Triggers recertification tracking if nextRecertDue is within 90 days.
   */
  export interface Params {
    readonly completionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationHours: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instructorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nextRecertDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly trainingType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records completionDate, durationHours, and isCertified status. Triggers recertification tracking if nextRecertDue is within 90 days.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logTrainingCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logTrainingCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records completionDate, durationHours, and isCertified status. Triggers recertification tracking if nextRecertDue is within 90 days.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} durationHours
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [instructorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextRecertDue]
 * @param {ActionParam.PrimitiveType<"string">} trainingType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logTrainingCompletion extends ActionDefinition<logTrainingCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logTrainingCompletion';
    description: 'Records completionDate, durationHours, and isCertified status. Triggers recertification tracking if nextRecertDue is within 90 days.';
    displayName: 'Log Training Completion';
    modifiedEntities: {
      TrainingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logTrainingCompletion.ParamsDefinition;
    rid: 'ri.action.log-training-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-training-completion';

    signatures: logTrainingCompletion.Signatures;
  };
  apiName: 'logTrainingCompletion';
  type: 'action';
  unsanitizedApiName: 'log-training-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const logTrainingCompletion: logTrainingCompletion = {
  apiName: 'logTrainingCompletion',
  type: 'action',
  unsanitizedApiName: 'log-training-completion',
  osdkMetadata: $osdkMetadata,
};
