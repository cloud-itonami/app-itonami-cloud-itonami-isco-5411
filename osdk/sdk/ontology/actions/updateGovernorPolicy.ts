import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGovernorPolicy {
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
    enforcementLevel: {
      displayName: 'EnforcementLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyCategory: {
      displayName: 'PolicyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresAuditTrail: {
      displayName: 'RequiresAuditTrail';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Modifies enforcementLevel or isEnforced status. All changes are logged to the audit ledger with actor identity from the firestation-governor profile.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyCategory: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly requiresAuditTrail?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies enforcementLevel or isEnforced status. All changes are logged to the audit ledger with actor identity from the firestation-governor profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies enforcementLevel or isEnforced status. All changes are logged to the audit ledger with actor identity from the firestation-governor profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [enforcementLevel]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforced
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} policyCategory
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresAuditTrail]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGovernorPolicy extends ActionDefinition<updateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGovernorPolicy';
    description: 'Modifies enforcementLevel or isEnforced status. All changes are logged to the audit ledger with actor identity from the firestation-governor profile.';
    displayName: 'Update Governor Policy';
    modifiedEntities: {
      GovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.update-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-governor-policy';

    signatures: updateGovernorPolicy.Signatures;
  };
  apiName: 'updateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'update-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGovernorPolicy: updateGovernorPolicy = {
  apiName: 'updateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'update-governor-policy',
  osdkMetadata: $osdkMetadata,
};
