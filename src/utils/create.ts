import type { OperationDetails } from "@little-nebulae/log";
import type { Except } from "type-fest";

import { generateOperationId } from "@little-nebulae/log";

import type { DetailedSucces } from "@/types";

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
