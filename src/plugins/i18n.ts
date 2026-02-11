import {
  DEFAULT_LANGUAGE,
  setLocaleLanguage,
  SUPPORTED_LANGUAGES,
  type I18nStore,
} from "@/locales";
import { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

declare module "fastify" {
  interface FastifyRequest {
    language: string;
  }
}

const i18nPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.decorateRequest("language", "");

  fastify.addHook("onRequest", async (request) => {
    const acceptLanguage = request.headers["accept-language"];

    let requestLang = acceptLanguage?.split(",")[0]?.trim() || DEFAULT_LANGUAGE;

    const isSupported = SUPPORTED_LANGUAGES.includes(requestLang as any);

    request.language = isSupported ? requestLang : DEFAULT_LANGUAGE;

    setLocaleLanguage.enterWith({
      lang: request.language as I18nStore["lang"],
    });

    // Debug para desenvolvimento
    fastify.log.debug({
      requestLang,
      finalLang: request.language,
      isSupported,
    });
  });
};

export default fp(i18nPlugin);
