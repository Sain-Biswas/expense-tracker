import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import { Layer } from "effect";
import { HttpRouter } from "effect/http";
import { HttpApiScalar } from "effect/http-api";
import { createServer } from "node:http";

import { ApiContract } from "~/index";

/**
 * Scalar documentation for the API.
 */
const ScalarRoutes = HttpApiScalar.layer(ApiContract, {
  path: "/docs",

  scalar: {
    theme: "deepSpace"
  }
});

/**
 * HTTP server containing ONLY the Scalar documentation routes.
 */
const ServerLayer = HttpRouter.serve(ScalarRoutes).pipe(
  Layer.provide(
    NodeHttpServer.layer(createServer, {
      port: 3003
    })
  )
);

/**
 * Start the server.
 */
Layer.launch(ServerLayer).pipe(NodeRuntime.runMain);
