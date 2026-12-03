import type { AnyBaseError } from "@little-nebulae/error";
import type { OperationDetails } from "@little-nebulae/log";
import type { Simplify } from "type-fest";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";

import type { DetailedAsyncResult, DetailedResult } from "@/types";

export function unwrapDetailedResult<TData>(
  result: DetailedResult<TData, AnyBaseError>,
): { data: TData; details: OperationDetails<"succeeded"> } {
  if (result.success) {
    const { data, details } = result;
    return { data, details };
  }
  const error = result.error;
  throw new UnexpectedError({
    message: composeErrorMessage({
      operation: "unwrap detailed result",
      reason: `"${error.message}"`,
    }),
    cause: error,
    meta: result.details as Simplify<OperationDetails<"failed">>,
  });
}

export async function unwrapDetailedAsyncResult<TData>(
  asyncResult: DetailedAsyncResult<TData, AnyBaseError>,
): Promise<{ data: TData; details: OperationDetails<"succeeded"> }> {
  const result = await asyncResult;
  return unwrapDetailedResult(result);
}
