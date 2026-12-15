import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewToShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedApparatus: {
      displayName: 'AssignedApparatus';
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
    crewSize: {
      displayName: 'CrewSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isStaffed: {
      displayName: 'IsStaffed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overtimeHours: {
      displayName: 'OvertimeHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Updates crewSize and isStaffed fields when personnel are assigned. Validates against GovernorPolicy to ensure no tactical-command authority is implied.
   */
  export interface Params {
    readonly assignedApparatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStaffed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overtimeHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates crewSize and isStaffed fields when personnel are assigned. Validates against GovernorPolicy to ensure no tactical-command authority is implied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewToShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewToShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates crewSize and isStaffed fields when personnel are assigned. Validates against GovernorPolicy to ensure no tactical-command authority is implied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedApparatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [crewSize]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStaffed]
 * @param {ActionParam.PrimitiveType<"double">} [overtimeHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewToShift extends ActionDefinition<assignCrewToShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewToShift';
    description: 'Updates crewSize and isStaffed fields when personnel are assigned. Validates against GovernorPolicy to ensure no tactical-command authority is implied.';
    displayName: 'Assign Crew to Shift';
    modifiedEntities: {
      CrewShiftAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewToShift.ParamsDefinition;
    rid: 'ri.action.assign-crew-to-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-to-shift';

    signatures: assignCrewToShift.Signatures;
  };
  apiName: 'assignCrewToShift';
  type: 'action';
  unsanitizedApiName: 'assign-crew-to-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewToShift: assignCrewToShift = {
  apiName: 'assignCrewToShift',
  type: 'action',
  unsanitizedApiName: 'assign-crew-to-shift',
  osdkMetadata: $osdkMetadata,
};
