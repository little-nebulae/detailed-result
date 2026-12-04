import type { AnyBaseError } from "@little-nebulae/error";
import type { Simplify } from "type-fest";

import { composeErrorMessage, UnexpectedError } from "@little-nebulae/error";

import type {
  DetailedAsyncResult,
  DetailedResult,
  FailedOperationDetails,
  SuccessfulOperationDetails,
} from "@/types";

export function unwrapDetailedResult<TData>(
  result: DetailedResult<TData, AnyBaseError>,
): { data: TData; details: SuccessfulOperationDetails } {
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
    meta: result.details as Simplify<FailedOperationDetails>,
  });
}

export async function unwrapDetailedAsyncResult<TData>(
  asyncResult: DetailedAsyncResult<TData, AnyBaseError>,
): Promise<{
  data: TData;
  details: SuccessfulOperationDetails;
}> {
  const result = await asyncResult;
  return unwrapDetailedResult(result);
}
