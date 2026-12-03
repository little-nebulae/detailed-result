import type { AnyBaseError } from "@little-nebulae/error";
import type { OperationDetails } from "@little-nebulae/log";
import type { Except } from "type-fest";

import { generateOperationId } from "@little-nebulae/log";

import type { DetailedFailure, DetailedSucces } from "@/types";

export function createDetailedSuccess<TData>({
  data,
  details,
}: {
  data: TData;
  details: Except<OperationDetails, "id" | "status">;
}): DetailedSucces<TData> {
  return {
    success: true,
    data,
    details: {
      id: generateOperationId(),
      status: "succeeded",
      ...details,
    },
  };
}

export function createDetailedFailure<TError extends AnyBaseError>({
  error,
  details,
}: {
  error: TError;
  details: Except<OperationDetails, "id" | "status">;
}): DetailedFailure<TError> {
  return {
    success: false,
    error,
    details: {
      id: generateOperationId(),
      status: "failed",
      ...details,
    },
  };
}
