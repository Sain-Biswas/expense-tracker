import { HttpApi } from "effect/http-api";
import { PaymentMethodsGroup } from "~/routes/payment-methods";

export const ApiContract = HttpApi.make("ExpenseTracker")
  .add(PaymentMethodsGroup)
  .prefix("/api");
