import { Effect, Console } from "effect";

const program = Console.log("Hello, World!");

// @ts-expect-error
const result = Effect.runSync(program);
