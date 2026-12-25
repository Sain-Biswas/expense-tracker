import { Schema } from "effect";

export const PaymentMethods = Schema.Struct({
  id: Schema.String,

  identifier: Schema.String
});
