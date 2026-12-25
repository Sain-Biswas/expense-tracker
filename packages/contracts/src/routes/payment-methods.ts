import { Schema } from "effect";
import { HttpApiEndpoint, HttpApiError, HttpApiGroup } from "effect/http-api";

import { PaymentMethods } from "~/schema/payment-methods";

export const PaymentMethodsGroup = HttpApiGroup.make("PaymentMethods")
  .add(
    HttpApiEndpoint.get("CurrentMethods", "/", {
      success: PaymentMethods
    }),

    HttpApiEndpoint.post("AddNew", "/", {
      success: Schema.Struct({
        success: Schema.Boolean
      }),
      error: HttpApiError.Unauthorized
    })
  )
  .prefix("/payment-methods");
