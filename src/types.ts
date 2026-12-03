import type { AnyBaseError } from "@little-nebulae/error";
import type { OperationDetails } from "@little-nebulae/log";
import type { Failure, Success } from "@little-nebulae/result";

export interface DetailedSucces<TData> extends Success<TData> {
  details: OperationDetails<"succeeded">;
}

export interface DetailedFailure<
  TError extends AnyBaseError,
> extends Failure<TError> {
  details: OperationDetails<"failed">;
}

export type DetailedResult<TData, TError extends AnyBaseError> =
  | DetailedSucces<TData>
  | DetailedFailure<TError>;

export type DetailedAsyncResult<TData, TError extends AnyBaseError> = Promise<
  DetailedResult<TData, TError>
>;
