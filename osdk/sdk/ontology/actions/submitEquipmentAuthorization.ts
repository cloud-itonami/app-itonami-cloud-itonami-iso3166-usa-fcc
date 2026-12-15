import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEquipmentAuthorization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizationType: {
      displayName: 'AuthorizationType';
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
    expirationDate: {
      displayName: 'ExpirationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fccGranteeCode: {
      displayName: 'FccGranteeCode';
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
    grantDate: {
      displayName: 'GrantDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testLabId: {
      displayName: 'TestLabId';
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
   * Record a new FCC equipment authorization submission with test lab reference and grantee code assignment.
   */
  export interface Params {
    readonly authorizationType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expirationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fccGranteeCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testLabId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new FCC equipment authorization submission with test lab reference and grantee code assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEquipmentAuthorization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEquipmentAuthorization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new FCC equipment authorization submission with test lab reference and grantee code assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorizationType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expirationDate]
 * @param {ActionParam.PrimitiveType<"string">} fccGranteeCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantDate]
 * @param {ActionParam.PrimitiveType<"string">} testLabId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEquipmentAuthorization extends ActionDefinition<submitEquipmentAuthorization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEquipmentAuthorization';
    description: 'Record a new FCC equipment authorization submission with test lab reference and grantee code assignment.';
    displayName: 'Submit Equipment Authorization';
    modifiedEntities: {
      EquipmentAuthorization: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEquipmentAuthorization.ParamsDefinition;
    rid: 'ri.action.submit-equipment-authorization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-equipment-authorization';

    signatures: submitEquipmentAuthorization.Signatures;
  };
  apiName: 'submitEquipmentAuthorization';
  type: 'action';
  unsanitizedApiName: 'submit-equipment-authorization';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEquipmentAuthorization: submitEquipmentAuthorization = {
  apiName: 'submitEquipmentAuthorization',
  type: 'action',
  unsanitizedApiName: 'submit-equipment-authorization',
  osdkMetadata: $osdkMetadata,
};
