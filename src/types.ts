import type { OperationDetails } from "@little-nebulae/log";
import type { Success } from "@little-nebulae/result";

export interface DetailedSucces<TData> extends Success<TData> {
  details: OperationDetails<"succeeded">;
}
