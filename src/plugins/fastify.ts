import { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import z from "zod";

const fastifyPlugin: FastifyPluginAsync = async (fastify) => {
  const acceptLanguageHeaderSchema = z.object({
    "accept-language": z
      .string()
      .default("pt-BR")
      .describe("Idioma da resposta"),
  });
  
  fastify.addHook("onRoute", (routeOptions) => {
    const schema = routeOptions.schema ?? {};

    if (schema.headers) {
      schema.headers = z.intersection(
        schema.headers as any,
        acceptLanguageHeaderSchema,
      );
    } else {
      schema.headers = acceptLanguageHeaderSchema;
    }

    routeOptions.schema = schema;
  });
};

export default fp(fastifyPlugin);
