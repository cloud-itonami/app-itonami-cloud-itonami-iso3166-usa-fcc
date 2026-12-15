import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRegulatoryObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cfrPart: {
      displayName: 'CfrPart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrSection: {
      displayName: 'CfrSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrTitle: {
      displayName: 'CfrTitle';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationText: {
      displayName: 'ObligationText';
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
   * Create a new regulatory obligation record from a verified eCFR or FCC rule citation, linking it to the citation catalog.
   */
  export interface Params {
    readonly cfrPart: ActionParam.PrimitiveType<'string'>;

    readonly cfrSection: ActionParam.PrimitiveType<'string'>;

    readonly cfrTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new regulatory obligation record from a verified eCFR or FCC rule citation, linking it to the citation catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRegulatoryObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRegulatoryObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new regulatory obligation record from a verified eCFR or FCC rule citation, linking it to the citation catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cfrPart
 * @param {ActionParam.PrimitiveType<"string">} cfrSection
 * @param {ActionParam.PrimitiveType<"string">} cfrTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"string">} [obligationText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRegulatoryObligation extends ActionDefinition<registerRegulatoryObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRegulatoryObligation';
    description: 'Create a new regulatory obligation record from a verified eCFR or FCC rule citation, linking it to the citation catalog.';
    displayName: 'Register Regulatory Obligation';
    modifiedEntities: {
      RegulatoryObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRegulatoryObligation.ParamsDefinition;
    rid: 'ri.action.register-regulatory-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-regulatory-obligation';

    signatures: registerRegulatoryObligation.Signatures;
  };
  apiName: 'registerRegulatoryObligation';
  type: 'action';
  unsanitizedApiName: 'register-regulatory-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRegulatoryObligation: registerRegulatoryObligation = {
  apiName: 'registerRegulatoryObligation',
  type: 'action',
  unsanitizedApiName: 'register-regulatory-obligation',
  osdkMetadata: $osdkMetadata,
};
