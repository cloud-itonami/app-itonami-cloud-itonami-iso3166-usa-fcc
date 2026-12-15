import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openUsfApplicationWindow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationWindowOpen: {
      displayName: 'ApplicationWindowOpen';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    billedEntityId: {
      displayName: 'BilledEntityId';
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
    fundingRate: {
      displayName: 'FundingRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    fundProgram: {
      displayName: 'FundProgram';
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
    lastDisbursementDate: {
      displayName: 'LastDisbursementDate';
      multiplicity: false;
      nullable: true;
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
   * Mark the current E-Rate or USF application window as open for a given fund program and billing entity.
   */
  export interface Params {
    readonly applicationWindowOpen?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly billedEntityId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fundingRate: ActionParam.PrimitiveType<'double'>;

    readonly fundProgram: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastDisbursementDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark the current E-Rate or USF application window as open for a given fund program and billing entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openUsfApplicationWindow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openUsfApplicationWindow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark the current E-Rate or USF application window as open for a given fund program and billing entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [applicationWindowOpen]
 * @param {ActionParam.PrimitiveType<"string">} billedEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fundingRate
 * @param {ActionParam.PrimitiveType<"string">} fundProgram
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDisbursementDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openUsfApplicationWindow extends ActionDefinition<openUsfApplicationWindow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openUsfApplicationWindow';
    description: 'Mark the current E-Rate or USF application window as open for a given fund program and billing entity.';
    displayName: 'Open USF Application Window';
    modifiedEntities: {
      UniversalServiceFund: {
        created: true;
        modified: false;
      };
    };
    parameters: openUsfApplicationWindow.ParamsDefinition;
    rid: 'ri.action.open-usf-application-window';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-usf-application-window';

    signatures: openUsfApplicationWindow.Signatures;
  };
  apiName: 'openUsfApplicationWindow';
  type: 'action';
  unsanitizedApiName: 'open-usf-application-window';
  osdkMetadata: typeof $osdkMetadata;
}

export const openUsfApplicationWindow: openUsfApplicationWindow = {
  apiName: 'openUsfApplicationWindow',
  type: 'action',
  unsanitizedApiName: 'open-usf-application-window',
  osdkMetadata: $osdkMetadata,
};
