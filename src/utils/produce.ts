import type { AnyBaseError } from "@little-nebulae/error";
import type { OperationDetails } from "@little-nebulae/log";
import type { Except } from "type-fest";

import type { DetailedAsyncResult, DetailedResult } from "@/types";

import { createDetailedFailure, createDetailedSuccess } from "@/utils/create";

export function produceDetailedResult<TData, TError extends AnyBaseError>({
  tryFn,
  catchFn,
  details,
  measurePerf = false,
}: {
  tryFn: () => TData;
  catchFn: (error: unknown) => TError;
  details: Except<OperationDetails, "id" | "status" | "perf">;
  measurePerf?: boolean;
}): DetailedResult<TData, TError> {
  const start = measurePerf ? performance.now() : undefined;
  try {
    const data = tryFn();
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedSuccess({
        data,
        details: { ...details, perf: { start, end, duration } },
      });
    }
    return createDetailedSuccess({ data, details });
  } catch (error) {
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedFailure({
        error: catchFn(error),
        details: { ...details, perf: { start, end, duration } },
      });
    }
    return createDetailedFailure({ error: catchFn(error), details });
  }
}

export async function produceDetailedAsyncResult<
  TData,
  TError extends AnyBaseError,
>({
  tryFn,
  catchFn,
  details,
  measurePerf = false,
}: {
  tryFn: () => Promise<TData>;
  catchFn: (error: unknown) => TError;
  details: Except<OperationDetails, "id" | "status" | "perf">;
  measurePerf?: boolean;
}): DetailedAsyncResult<TData, TError> {
  const start = measurePerf ? performance.now() : undefined;
  try {
    const data = await tryFn();
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedSuccess({
        data,
        details: { ...details, perf: { start, end, duration } },
      });
    }
    return createDetailedSuccess({ data, details });
  } catch (error) {
    if (start !== undefined) {
      const end = performance.now();
      const duration = end - start;
      return createDetailedFailure({
        error: catchFn(error),
        details: { ...details, perf: { start, end, duration } },
      });
    }
    return createDetailedFailure({ error: catchFn(error), details });
  }
}
