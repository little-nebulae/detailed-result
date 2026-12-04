import type { AnyBaseError } from "@little-nebulae/error";
import type { OperationDetails } from "@little-nebulae/log";
import type { Failure, Success } from "@little-nebulae/result";

export type SuccessfulOperationDetails = OperationDetails<
  unknown,
  unknown,
  "succeeded"
>;
export type FailedOperationDetails = OperationDetails<
  unknown,
  unknown,
  "failed"
>;

export interface DetailedSucces<TData> extends Success<TData> {
  details: SuccessfulOperationDetails;
}

export interface DetailedFailure<
  TError extends AnyBaseError,
> extends Failure<TError> {
  details: FailedOperationDetails;
}

export type DetailedResult<TData, TError extends AnyBaseError> =
  | DetailedSucces<TData>
  | DetailedFailure<TError>;

export type DetailedAsyncResult<TData, TError extends AnyBaseError> = Promise<
  DetailedResult<TData, TError>
>;
