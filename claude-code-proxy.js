// src/utils/instrument.ts
import * as Sentry from "@sentry/node";
import { nodeProfilingIntegration } from "@sentry/profiling-node";
var IGNORE_OUTGOING_REQUESTS = /* @__PURE__ */ new Set(["/bolt/api/analytics"]);
var CUSTOM_SAMPLE_RATES = /* @__PURE__ */ new Map([
  ["/health", 0],
  ["/bolt/api/analytics", 0]
]);
Sentry.init({
  dsn: "https://ab4b3664095ba1154518b9a12cb9659d@o4509445939331072.ingest.us.sentry.io/4509916249522176",
  environment: process.env.BOLT_ENV || "development",
  release: process.env.COMMIT_SHA || process.env.GITHUB_SHA || "unknown",
  serverName: "claude-code-proxy",
  sendDefaultPii: true,
  tracesSampleRate: 1,
  sampleRate: 0.1,
  profilesSampleRate: 0,
  enableLogs: true,
  debug: false,
  // enable auto-instrumentation for Node.js modules
  integrations: [
    // auto-instrument HTTP, fs, and other Node.js modules
    Sentry.httpIntegration(),
    Sentry.nativeNodeFetchIntegration({
      ignoreOutgoingRequests(urlString) {
        const url = new URL(urlString, "http://localhost");
        return IGNORE_OUTGOING_REQUESTS.has(url.pathname);
      }
    }),
    Sentry.fsIntegration(),
    Sentry.consoleIntegration(),
    nodeProfilingIntegration()
  ],
  tracesSampler: (ctx) => {
    if (ctx.normalizedRequest?.url) {
      const url = new URL(ctx.normalizedRequest.url);
      if (url.pathname.startsWith("/npm-registry/")) {
        return 0;
      }
      if (CUSTOM_SAMPLE_RATES.has(url.pathname)) {
        return CUSTOM_SAMPLE_RATES.get(url.pathname);
      }
    }
    return ctx.inheritOrSampleWith(1);
  },
  beforeSend(event) {
    if (!event.tags) {
      event.tags = {};
    }
    event.tags.service = "claude-code-proxy";
    event.tags.component = "api-proxy";
    return event;
  }
});

// ../../node_modules/.pnpm/@hono+node-server@1.18.2_hono@4.9.1/node_modules/@hono/node-server/dist/index.mjs
import { createServer as createServerHTTP } from "http";
import { Http2ServerRequest as Http2ServerRequest2 } from "http2";
import { Http2ServerRequest } from "http2";
import { Readable } from "stream";
import crypto2 from "crypto";
var RequestError = class extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "RequestError";
  }
};
var toRequestError = (e) => {
  if (e instanceof RequestError) {
    return e;
  }
  return new RequestError(e.message, { cause: e });
};
var GlobalRequest = global.Request;
var Request2 = class extends GlobalRequest {
  constructor(input, options) {
    if (typeof input === "object" && getRequestCache in input) {
      input = input[getRequestCache]();
    }
    if (typeof options?.body?.getReader !== "undefined") {
      options.duplex ??= "half";
    }
    super(input, options);
  }
};
var wrapBodyStream = Symbol("wrapBodyStream");
var newRequestFromIncoming = (method, url, incoming, abortController) => {
  const headerRecord = [];
  const rawHeaders = incoming.rawHeaders;
  for (let i = 0; i < rawHeaders.length; i += 2) {
    const { [i]: key, [i + 1]: value } = rawHeaders;
    if (key.charCodeAt(0) /*:*/ !== 58) {
      headerRecord.push([key, value]);
    }
  }
  const init2 = {
    method,
    headers: headerRecord,
    signal: abortController.signal
  };
  if (method === "TRACE") {
    init2.method = "GET";
    const req = new Request2(url, init2);
    Object.defineProperty(req, "method", {
      get() {
        return "TRACE";
      }
    });
    return req;
  }
  if (!(method === "GET" || method === "HEAD")) {
    if ("rawBody" in incoming && incoming.rawBody instanceof Buffer) {
      init2.body = new ReadableStream({
        start(controller) {
          controller.enqueue(incoming.rawBody);
          controller.close();
        }
      });
    } else if (incoming[wrapBodyStream]) {
      let reader;
      init2.body = new ReadableStream({
        async pull(controller) {
          try {
            reader ||= Readable.toWeb(incoming).getReader();
            const { done, value } = await reader.read();
            if (done) {
              controller.close();
            } else {
              controller.enqueue(value);
            }
          } catch (error) {
            controller.error(error);
          }
        }
      });
    } else {
      init2.body = Readable.toWeb(incoming);
    }
  }
  return new Request2(url, init2);
};
var getRequestCache = Symbol("getRequestCache");
var requestCache = Symbol("requestCache");
var incomingKey = Symbol("incomingKey");
var urlKey = Symbol("urlKey");
var abortControllerKey = Symbol("abortControllerKey");
var getAbortController = Symbol("getAbortController");
var requestPrototype = {
  get method() {
    return this[incomingKey].method || "GET";
  },
  get url() {
    return this[urlKey];
  },
  [getAbortController]() {
    this[getRequestCache]();
    return this[abortControllerKey];
  },
  [getRequestCache]() {
    this[abortControllerKey] ||= new AbortController();
    return (this[requestCache] ||= newRequestFromIncoming(
      this.method,
      this[urlKey],
      this[incomingKey],
      this[abortControllerKey]
    ));
  }
};
[
  "body",
  "bodyUsed",
  "cache",
  "credentials",
  "destination",
  "headers",
  "integrity",
  "mode",
  "redirect",
  "referrer",
  "referrerPolicy",
  "signal",
  "keepalive"
].forEach((k) => {
  Object.defineProperty(requestPrototype, k, {
    get() {
      return this[getRequestCache]()[k];
    }
  });
});
["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((k) => {
  Object.defineProperty(requestPrototype, k, {
    value: function () {
      return this[getRequestCache]()[k]();
    }
  });
});
Object.setPrototypeOf(requestPrototype, Request2.prototype);
var newRequest = (incoming, defaultHostname) => {
  const req = Object.create(requestPrototype);
  req[incomingKey] = incoming;
  const incomingUrl = incoming.url || "";
  if (
    incomingUrl[0] !== "/" && // short-circuit for performance. most requests are relative URL.
    (incomingUrl.startsWith("http://") || incomingUrl.startsWith("https://"))
  ) {
    if (incoming instanceof Http2ServerRequest) {
      throw new RequestError("Absolute URL for :path is not allowed in HTTP/2");
    }
    try {
      const url2 = new URL(incomingUrl);
      req[urlKey] = url2.href;
    } catch (e) {
      throw new RequestError("Invalid absolute URL", { cause: e });
    }
    return req;
  }
  const host =
    (incoming instanceof Http2ServerRequest
      ? incoming.authority
      : incoming.headers.host) || defaultHostname;
  if (!host) {
    throw new RequestError("Missing host header");
  }
  let scheme;
  if (incoming instanceof Http2ServerRequest) {
    scheme = incoming.scheme;
    if (!(scheme === "http" || scheme === "https")) {
      throw new RequestError("Unsupported scheme");
    }
  } else {
    scheme = incoming.socket && incoming.socket.encrypted ? "https" : "http";
  }
  const url = new URL(`${scheme}://${host}${incomingUrl}`);
  if (
    url.hostname.length !== host.length &&
    url.hostname !== host.replace(/:\d+$/, "")
  ) {
    throw new RequestError("Invalid host header");
  }
  req[urlKey] = url.href;
  return req;
};
var responseCache = Symbol("responseCache");
var getResponseCache = Symbol("getResponseCache");
var cacheKey = Symbol("cache");
var GlobalResponse = global.Response;
var Response2 = class _Response {
  #body;
  #init;
  [getResponseCache]() {
    delete this[cacheKey];
    return (this[responseCache] ||= new GlobalResponse(this.#body, this.#init));
  }
  constructor(body, init2) {
    let headers;
    this.#body = body;
    if (init2 instanceof _Response) {
      const cachedGlobalResponse = init2[responseCache];
      if (cachedGlobalResponse) {
        this.#init = cachedGlobalResponse;
        this[getResponseCache]();
        return;
      } else {
        this.#init = init2.#init;
        headers = new Headers(init2.#init.headers);
      }
    } else {
      this.#init = init2;
    }
    if (
      typeof body === "string" ||
      typeof body?.getReader !== "undefined" ||
      body instanceof Blob ||
      body instanceof Uint8Array
    ) {
      headers ||= init2?.headers || {
        "content-type": "text/plain; charset=UTF-8"
      };
      this[cacheKey] = [init2?.status || 200, body, headers];
    }
  }
  get headers() {
    const cache = this[cacheKey];
    if (cache) {
      if (!(cache[2] instanceof Headers)) {
        cache[2] = new Headers(cache[2]);
      }
      return cache[2];
    }
    return this[getResponseCache]().headers;
  }
  get status() {
    return this[cacheKey]?.[0] ?? this[getResponseCache]().status;
  }
  get ok() {
    const status = this.status;
    return status >= 200 && status < 300;
  }
};
[
  "body",
  "bodyUsed",
  "redirected",
  "statusText",
  "trailers",
  "type",
  "url"
].forEach((k) => {
  Object.defineProperty(Response2.prototype, k, {
    get() {
      return this[getResponseCache]()[k];
    }
  });
});
["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((k) => {
  Object.defineProperty(Response2.prototype, k, {
    value: function () {
      return this[getResponseCache]()[k]();
    }
  });
});
Object.setPrototypeOf(Response2, GlobalResponse);
Object.setPrototypeOf(Response2.prototype, GlobalResponse.prototype);
async function readWithoutBlocking(readPromise) {
  return Promise.race([
    readPromise,
    Promise.resolve().then(() => Promise.resolve(void 0))
  ]);
}
function writeFromReadableStreamDefaultReader(
  reader,
  writable,
  currentReadPromise
) {
  const handleError = () => {};
  writable.on("error", handleError);
  (currentReadPromise ?? reader.read()).then(flow, handleStreamError);
  return reader.closed.finally(() => {
    writable.off("error", handleError);
  });
  function handleStreamError(error) {
    if (error) {
      writable.destroy(error);
    }
  }
  function onDrain() {
    reader.read().then(flow, handleStreamError);
  }
  function flow({ done, value }) {
    try {
      if (done) {
        writable.end();
      } else if (!writable.write(value)) {
        writable.once("drain", onDrain);
      } else {
        return reader.read().then(flow, handleStreamError);
      }
    } catch (e) {
      handleStreamError(e);
    }
  }
}
function writeFromReadableStream(stream, writable) {
  if (stream.locked) {
    throw new TypeError("ReadableStream is locked.");
  } else if (writable.destroyed) {
    return;
  }
  return writeFromReadableStreamDefaultReader(stream.getReader(), writable);
}
var buildOutgoingHttpHeaders = (headers) => {
  const res = {};
  if (!(headers instanceof Headers)) {
    headers = new Headers(headers ?? void 0);
  }
  const cookies = [];
  for (const [k, v] of headers) {
    if (k === "set-cookie") {
      cookies.push(v);
    } else {
      res[k] = v;
    }
  }
  if (cookies.length > 0) {
    res["set-cookie"] = cookies;
  }
  res["content-type"] ??= "text/plain; charset=UTF-8";
  return res;
};
var X_ALREADY_SENT = "x-hono-already-sent";
var webFetch = global.fetch;
if (typeof global.crypto === "undefined") {
  global.crypto = crypto2;
}
global.fetch = (info, init2) => {
  init2 = {
    // Disable compression handling so people can return the result of a fetch
    // directly in the loader without messing with the Content-Encoding header.
    compress: false,
    ...init2
  };
  return webFetch(info, init2);
};
var outgoingEnded = Symbol("outgoingEnded");
var handleRequestError = () =>
  new Response(null, {
    status: 400
  });
var handleFetchError = (e) =>
  new Response(null, {
    status:
      e instanceof Error &&
      (e.name === "TimeoutError" || e.constructor.name === "TimeoutError")
        ? 504
        : 500
  });
var handleResponseError = (e, outgoing) => {
  const err = e instanceof Error ? e : new Error("unknown error", { cause: e });
  if (err.code === "ERR_STREAM_PREMATURE_CLOSE") {
    console.info("The user aborted a request.");
  } else {
    console.error(e);
    if (!outgoing.headersSent) {
      outgoing.writeHead(500, { "Content-Type": "text/plain" });
    }
    outgoing.end(`Error: ${err.message}`);
    outgoing.destroy(err);
  }
};
var flushHeaders = (outgoing) => {
  if ("flushHeaders" in outgoing && outgoing.writable) {
    outgoing.flushHeaders();
  }
};
var responseViaCache = async (res, outgoing) => {
  let [status, body, header] = res[cacheKey];
  if (header instanceof Headers) {
    header = buildOutgoingHttpHeaders(header);
  }
  if (typeof body === "string") {
    header["Content-Length"] = Buffer.byteLength(body);
  } else if (body instanceof Uint8Array) {
    header["Content-Length"] = body.byteLength;
  } else if (body instanceof Blob) {
    header["Content-Length"] = body.size;
  }
  outgoing.writeHead(status, header);
  if (typeof body === "string" || body instanceof Uint8Array) {
    outgoing.end(body);
  } else if (body instanceof Blob) {
    outgoing.end(new Uint8Array(await body.arrayBuffer()));
  } else {
    flushHeaders(outgoing);
    await writeFromReadableStream(body, outgoing)?.catch((e) =>
      handleResponseError(e, outgoing)
    );
  }
  outgoing[outgoingEnded]?.();
};
var responseViaResponseObject = async (res, outgoing, options = {}) => {
  if (res instanceof Promise) {
    if (options.errorHandler) {
      try {
        res = await res;
      } catch (err) {
        const errRes = await options.errorHandler(err);
        if (!errRes) {
          return;
        }
        res = errRes;
      }
    } else {
      res = await res.catch(handleFetchError);
    }
  }
  if (cacheKey in res) {
    return responseViaCache(res, outgoing);
  }
  const resHeaderRecord = buildOutgoingHttpHeaders(res.headers);
  if (res.body) {
    const reader = res.body.getReader();
    const values = [];
    let done = false;
    let currentReadPromise = void 0;
    if (resHeaderRecord["transfer-encoding"] !== "chunked") {
      let maxReadCount = 2;
      for (let i = 0; i < maxReadCount; i++) {
        currentReadPromise ||= reader.read();
        const chunk = await readWithoutBlocking(currentReadPromise).catch(
          (e) => {
            console.error(e);
            done = true;
          }
        );
        if (!chunk) {
          if (i === 1) {
            await new Promise((resolve) => setTimeout(resolve));
            maxReadCount = 3;
            continue;
          }
          break;
        }
        currentReadPromise = void 0;
        if (chunk.value) {
          values.push(chunk.value);
        }
        if (chunk.done) {
          done = true;
          break;
        }
      }
      if (done && !("content-length" in resHeaderRecord)) {
        resHeaderRecord["content-length"] = values.reduce(
          (acc, value) => acc + value.length,
          0
        );
      }
    }
    outgoing.writeHead(res.status, resHeaderRecord);
    values.forEach((value) => {
      outgoing.write(value);
    });
    if (done) {
      outgoing.end();
    } else {
      if (values.length === 0) {
        flushHeaders(outgoing);
      }
      await writeFromReadableStreamDefaultReader(
        reader,
        outgoing,
        currentReadPromise
      );
    }
  } else if (resHeaderRecord[X_ALREADY_SENT]) {
  } else {
    outgoing.writeHead(res.status, resHeaderRecord);
    outgoing.end();
  }
  outgoing[outgoingEnded]?.();
};
var getRequestListener = (fetchCallback, options = {}) => {
  const autoCleanupIncoming = options.autoCleanupIncoming ?? true;
  if (options.overrideGlobalObjects !== false && global.Request !== Request2) {
    Object.defineProperty(global, "Request", {
      value: Request2
    });
    Object.defineProperty(global, "Response", {
      value: Response2
    });
  }
  return async (incoming, outgoing) => {
    let res, req;
    try {
      req = newRequest(incoming, options.hostname);
      let incomingEnded =
        !autoCleanupIncoming ||
        incoming.method === "GET" ||
        incoming.method === "HEAD";
      if (!incomingEnded) {
        incoming[wrapBodyStream] = true;
        incoming.on("end", () => {
          incomingEnded = true;
        });
        if (incoming instanceof Http2ServerRequest2) {
          outgoing[outgoingEnded] = () => {
            if (!incomingEnded) {
              setTimeout(() => {
                if (!incomingEnded) {
                  setTimeout(() => {
                    incoming.destroy();
                    outgoing.destroy();
                  });
                }
              });
            }
          };
        }
      }
      outgoing.on("close", () => {
        const abortController = req[abortControllerKey];
        if (abortController) {
          if (incoming.errored) {
            req[abortControllerKey].abort(incoming.errored.toString());
          } else if (!outgoing.writableFinished) {
            req[abortControllerKey].abort(
              "Client connection prematurely closed."
            );
          }
        }
        if (!incomingEnded) {
          setTimeout(() => {
            if (!incomingEnded) {
              setTimeout(() => {
                incoming.destroy();
              });
            }
          });
        }
      });
      res = fetchCallback(req, { incoming, outgoing });
      if (cacheKey in res) {
        return responseViaCache(res, outgoing);
      }
    } catch (e) {
      if (!res) {
        if (options.errorHandler) {
          res = await options.errorHandler(req ? e : toRequestError(e));
          if (!res) {
            return;
          }
        } else if (!req) {
          res = handleRequestError();
        } else {
          res = handleFetchError(e);
        }
      } else {
        return handleResponseError(e, outgoing);
      }
    }
    try {
      return await responseViaResponseObject(res, outgoing, options);
    } catch (e) {
      return handleResponseError(e, outgoing);
    }
  };
};
var createAdaptorServer = (options) => {
  const fetchCallback = options.fetch;
  const requestListener = getRequestListener(fetchCallback, {
    hostname: options.hostname,
    overrideGlobalObjects: options.overrideGlobalObjects,
    autoCleanupIncoming: options.autoCleanupIncoming
  });
  const createServer = options.createServer || createServerHTTP;
  const server = createServer(options.serverOptions || {}, requestListener);
  return server;
};
var serve = (options, listeningListener) => {
  const server = createAdaptorServer(options);
  server.listen(options?.port ?? 3e3, options.hostname, () => {
    const serverInfo = server.address();
    listeningListener && listeningListener(serverInfo);
  });
  return server;
};

// ../cloudflare-utils/src/utils/url.ts
function normalizeSearch(url) {
  if (url.search.length === 0) {
    return "";
  }
  const params = [];
  for (const [key, value] of url.searchParams.entries()) {
    if (value === "") {
      params.push(key);
    } else {
      params.push(`${key}=${encodeURIComponent(value)}`);
    }
  }
  return `?${params.join("&")}`;
}

// ../cloudflare-utils/src/proxy.ts
var ALLOW_AUTH_EXCLUDE_REQUEST_HEADERS = [
  "cookie",
  "origin",
  "host",
  "x-forwarded-for",
  "cf-connecting-ip"
];
var DEFAULT_EXCLUDE_REQUEST_HEADERS = [
  ...ALLOW_AUTH_EXCLUDE_REQUEST_HEADERS,
  "authorization"
];
var DEFAULT_EXCLUDE_RESPONSE_HEADERS = [
  "set-cookie",
  "content-encoding",
  "content-length",
  "transfer-encoding"
];
var SENTRY_HEADERS = ["sentry-trace", "baggage"];
var NULL_BODY_STATUS_CODES = [101, 103, 204, 205, 304];
async function proxyTo(request, config) {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const prefix = config.prefix ?? "/";
  const targetPath = config.stripPrefix
    ? pathname.slice(prefix.length)
    : pathname;
  const stripPrefix = config.stripPrefix ?? false;
  const targetUrl = new URL(config.target);
  if (targetUrl.pathname !== "/") {
    throw new Error(
      `Target URL ${config.target} has a pathname that is ignored.`
    );
  }
  targetUrl.pathname = targetPath;
  targetUrl.search = normalizeSearch(url);
  const isHalfDuplex = request.method !== "GET" && request.method !== "HEAD";
  const response = await fetch(targetUrl, {
    method: request.method,
    redirect: "manual",
    headers: transformRequestHeaders(request.headers, config.request),
    body: isHalfDuplex ? request.body : void 0,
    duplex: isHalfDuplex ? "half" : void 0,
    signal: request.signal
  });
  const body = NULL_BODY_STATUS_CODES.includes(response.status)
    ? null
    : response.body;
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: transformResponseHeaders(
      response.headers,
      {
        sourceBase: new URL(stripPrefix ? prefix : "", url.origin),
        targetBase: new URL(stripPrefix ? prefix : "", config.target)
      },
      config.response
    )
  });
}
function transformRequestHeaders(
  headers,
  { excludeHeaders = DEFAULT_EXCLUDE_REQUEST_HEADERS, addHeaders = {} } = {}
) {
  return new Headers({
    ...Object.fromEntries(
      Array.from(headers.entries()).filter(
        ([key]) =>
          !excludeHeaders.includes(key.toLowerCase()) &&
          !SENTRY_HEADERS.includes(key.toLowerCase())
      )
    ),
    ...addHeaders
  });
}
function transformResponseHeaders(
  headers,
  { sourceBase, targetBase },
  { excludeHeaders = DEFAULT_EXCLUDE_RESPONSE_HEADERS, addHeaders = {} } = {}
) {
  const newHeaders = new Headers();
  for (const [key, value] of headers.entries()) {
    if (!excludeHeaders.includes(key.toLowerCase())) {
      newHeaders.set(key, value);
    }
  }
  for (const [key, value] of Object.entries(addHeaders)) {
    newHeaders.set(key, value);
  }
  const location = headers.get("location");
  let locationURL;
  if (location) {
    try {
      locationURL = new URL(location);
    } catch {}
  }
  if (locationURL && locationURL.origin === targetBase.origin) {
    locationURL.hostname = sourceBase.hostname;
    locationURL.port = sourceBase.port;
    locationURL.protocol = sourceBase.protocol;
    newHeaders.set("location", locationURL.toString());
  }
  return newHeaders;
}

// ../../node_modules/.pnpm/@hono+node-server@1.18.2_hono@4.9.1/node_modules/@hono/node-server/dist/conninfo.mjs
var getConnInfo = (c) => {
  const bindings = c.env.server ? c.env.server : c.env;
  const address = bindings.incoming.socket.remoteAddress;
  const port = bindings.incoming.socket.remotePort;
  const family = bindings.incoming.socket.remoteFamily;
  return {
    remote: {
      address,
      port,
      addressType:
        family === "IPv4" ? "IPv4" : family === "IPv6" ? "IPv6" : void 0
    }
  };
};

// src/app.ts
import * as Sentry6 from "@sentry/node";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/compose.js
var compose = (middleware, onError, onNotFound) => {
  return (context, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index) {
        throw new Error("next() called multiple times");
      }
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context.req.routeIndex = i;
      } else {
        handler = (i === middleware.length && next) || void 0;
      }
      if (handler) {
        try {
          res = await handler(context, () => dispatch(i + 1));
        } catch (err) {
          if (err instanceof Error && onError) {
            context.error = err;
            res = await onError(err, context);
            isError = true;
          } else {
            throw err;
          }
        }
      } else {
        if (context.finalized === false && onNotFound) {
          res = await onNotFound(context);
        }
      }
      if (res && (context.finalized === false || isError)) {
        context.res = res;
      }
      return context;
    }
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/request/constants.js
var GET_MATCH_RESULT = Symbol();

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/body.js
var parseBody = async (
  request,
  options = /* @__PURE__ */ Object.create(null)
) => {
  const { all = false, dot = false } = options;
  const headers =
    request instanceof HonoRequest ? request.raw.headers : request.headers;
  const contentType = headers.get("Content-Type");
  if (
    contentType?.startsWith("multipart/form-data") ||
    contentType?.startsWith("application/x-www-form-urlencoded")
  ) {
    return parseFormData(request, { all, dot });
  }
  return {};
};
async function parseFormData(request, options) {
  const formData = await request.formData();
  if (formData) {
    return convertFormDataToBodyData(formData, options);
  }
  return {};
}
function convertFormDataToBodyData(formData, options) {
  const form = /* @__PURE__ */ Object.create(null);
  formData.forEach((value, key) => {
    const shouldParseAllValues = options.all || key.endsWith("[]");
    if (!shouldParseAllValues) {
      form[key] = value;
    } else {
      handleParsingAllValues(form, key, value);
    }
  });
  if (options.dot) {
    Object.entries(form).forEach(([key, value]) => {
      const shouldParseDotValues = key.includes(".");
      if (shouldParseDotValues) {
        handleParsingNestedValues(form, key, value);
        delete form[key];
      }
    });
  }
  return form;
}
var handleParsingAllValues = (form, key, value) => {
  if (form[key] !== void 0) {
    if (Array.isArray(form[key])) {
      form[key].push(value);
    } else {
      form[key] = [form[key], value];
    }
  } else {
    if (!key.endsWith("[]")) {
      form[key] = value;
    } else {
      form[key] = [value];
    }
  }
};
var handleParsingNestedValues = (form, key, value) => {
  let nestedForm = form;
  const keys = key.split(".");
  keys.forEach((key2, index) => {
    if (index === keys.length - 1) {
      nestedForm[key2] = value;
    } else {
      if (
        !nestedForm[key2] ||
        typeof nestedForm[key2] !== "object" ||
        Array.isArray(nestedForm[key2]) ||
        nestedForm[key2] instanceof File
      ) {
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/url.js
var splitPath = (path) => {
  const paths = path.split("/");
  if (paths[0] === "") {
    paths.shift();
  }
  return paths;
};
var splitRoutingPath = (routePath) => {
  const { groups, path } = extractGroupsFromPath(routePath);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
};
var extractGroupsFromPath = (path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match, index) => {
    const mark = `@${index}`;
    groups.push([mark, match]);
    return mark;
  });
  return { groups, path };
};
var replaceGroupMarks = (paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--) {
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
    }
  }
  return paths;
};
var patternCache = {};
var getPattern = (label, next) => {
  if (label === "*") {
    return "*";
  }
  const match = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match) {
    const cacheKey2 = `${label}#${next}`;
    if (!patternCache[cacheKey2]) {
      if (match[2]) {
        patternCache[cacheKey2] =
          next && next[0] !== ":" && next[0] !== "*"
            ? [cacheKey2, match[1], new RegExp(`^${match[2]}(?=/${next})`)]
            : [label, match[1], new RegExp(`^${match[2]}$`)];
      } else {
        patternCache[cacheKey2] = [label, match[1], true];
      }
    }
    return patternCache[cacheKey2];
  }
  return null;
};
var tryDecode = (str, decoder2) => {
  try {
    return decoder2(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match) => {
      try {
        return decoder2(match);
      } catch {
        return match;
      }
    });
  }
};
var tryDecodeURI = (str) => tryDecode(str, decodeURI);
var getPath = (request) => {
  const url = request.url;
  const start = url.indexOf("/", url.charCodeAt(9) === 58 ? 13 : 8);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const path = url.slice(start, queryIndex === -1 ? void 0 : queryIndex);
      return tryDecodeURI(
        path.includes("%25") ? path.replace(/%25/g, "%2525") : path
      );
    } else if (charCode === 63) {
      break;
    }
  }
  return url.slice(start, i);
};
var getPathNoStrict = (request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/"
    ? result.slice(0, -1)
    : result;
};
var mergePath = (base, sub, ...rest) => {
  if (rest.length) {
    sub = mergePath(sub, ...rest);
  }
  return `${base?.[0] === "/" ? "" : "/"}${base}${
    sub === "/"
      ? ""
      : `${base?.at(-1) === "/" ? "" : "/"}${
          sub?.[0] === "/" ? sub.slice(1) : sub
        }`
  }`;
};
var checkOptionalParameter = (path) => {
  if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":")) {
    return null;
  }
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment)) {
      basePath += "/" + segment;
    } else if (/\:/.test(segment)) {
      if (/\?/.test(segment)) {
        if (results.length === 0 && basePath === "") {
          results.push("/");
        } else {
          results.push(basePath);
        }
        const optionalSegment = segment.replace("?", "");
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else {
        basePath += "/" + segment;
      }
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
};
var _decodeURI = (value) => {
  if (!/[%+]/.test(value)) {
    return value;
  }
  if (value.indexOf("+") !== -1) {
    value = value.replace(/\+/g, " ");
  }
  return value.indexOf("%") !== -1
    ? tryDecode(value, decodeURIComponent_)
    : value;
};
var _getQueryParam = (url, key, multiple) => {
  let encoded;
  if (!multiple && key && !/[%+]/.test(key)) {
    let keyIndex2 = url.indexOf(`?${key}`, 8);
    if (keyIndex2 === -1) {
      keyIndex2 = url.indexOf(`&${key}`, 8);
    }
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61) {
        const valueIndex = keyIndex2 + key.length + 2;
        const endIndex = url.indexOf("&", valueIndex);
        return _decodeURI(
          url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex)
        );
      } else if (trailingKeyCode == 38 || isNaN(trailingKeyCode)) {
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded) {
      return void 0;
    }
  }
  const results = {};
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) {
      valueIndex = -1;
    }
    let name = url.slice(
      keyIndex + 1,
      valueIndex === -1
        ? nextKeyIndex === -1
          ? void 0
          : nextKeyIndex
        : valueIndex
    );
    if (encoded) {
      name = _decodeURI(name);
    }
    keyIndex = nextKeyIndex;
    if (name === "") {
      continue;
    }
    let value;
    if (valueIndex === -1) {
      value = "";
    } else {
      value = url.slice(
        valueIndex + 1,
        nextKeyIndex === -1 ? void 0 : nextKeyIndex
      );
      if (encoded) {
        value = _decodeURI(value);
      }
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name]))) {
        results[name] = [];
      }
      results[name].push(value);
    } else {
      results[name] ??= value;
    }
  }
  return key ? results[key] : results;
};
var getQueryParam = _getQueryParam;
var getQueryParams = (url, key) => {
  return _getQueryParam(url, key, true);
};
var decodeURIComponent_ = decodeURIComponent;

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/request.js
var tryDecodeURIComponent = (str) => tryDecode(str, decodeURIComponent_);
var HonoRequest = class {
  raw;
  #validatedData;
  #matchResult;
  routeIndex = 0;
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
    this.#validatedData = {};
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex][1][key];
    const param = this.#getParamValue(paramKey);
    return param
      ? /\%/.test(param)
        ? tryDecodeURIComponent(param)
        : param
      : void 0;
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex][1]);
    for (const key of keys) {
      const value = this.#getParamValue(
        this.#matchResult[0][this.routeIndex][1][key]
      );
      if (value && typeof value === "string") {
        decoded[key] = /\%/.test(value) ? tryDecodeURIComponent(value) : value;
      }
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name) {
      return this.raw.headers.get(name) ?? void 0;
    }
    const headerData = {};
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return (this.bodyCache.parsedBody ??= await parseBody(this, options));
  }
  #cachedBody = (key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody) {
      return cachedBody;
    }
    const anyCachedKey = Object.keys(bodyCache)[0];
    if (anyCachedKey) {
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json") {
          body = JSON.stringify(body);
        }
        return new Response(body)[key]();
      });
    }
    return (bodyCache[key] = raw2[key]());
  };
  json() {
    return this.#cachedBody("text").then((text) => JSON.parse(text));
  }
  text() {
    return this.#cachedBody("text");
  }
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  blob() {
    return this.#cachedBody("blob");
  }
  formData() {
    return this.#cachedBody("formData");
  }
  addValidatedData(target, data) {
    this.#validatedData[target] = data;
  }
  valid(target) {
    return this.#validatedData[target];
  }
  get url() {
    return this.raw.url;
  }
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex]
      .path;
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = (value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
};
var resolveCallback = async (
  str,
  phase,
  preserveCallbacks,
  context,
  buffer
) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise)) {
      str = str.toString();
    }
    if (str instanceof Promise) {
      str = await str;
    }
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length) {
    return Promise.resolve(str);
  }
  if (buffer) {
    buffer[0] += str;
  } else {
    buffer = [str];
  }
  const resStr = Promise.all(
    callbacks.map((c) => c({ phase, buffer, context }))
  ).then((res) =>
    Promise.all(
      res
        .filter(Boolean)
        .map((str2) => resolveCallback(str2, phase, false, context, buffer))
    ).then(() => buffer[0])
  );
  if (preserveCallbacks) {
    return raw(await resStr, callbacks);
  } else {
    return resStr;
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = (contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
};
var Context = class {
  #rawRequest;
  #req;
  env = {};
  #var;
  finalized = false;
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  get req() {
    this.#req ??= new HonoRequest(
      this.#rawRequest,
      this.#path,
      this.#matchResult
    );
    return this.#req;
  }
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no FetchEvent");
    }
  }
  get executionCtx() {
    if (this.#executionCtx) {
      return this.#executionCtx;
    } else {
      throw Error("This context has no ExecutionContext");
    }
  }
  get res() {
    return (this.#res ||= new Response(null, {
      headers: (this.#preparedHeaders ??= new Headers())
    }));
  }
  set res(_res) {
    if (this.#res && _res) {
      _res = new Response(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type") {
          continue;
        }
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies) {
            _res.headers.append("set-cookie", cookie);
          }
        } else {
          _res.headers.set(k, v);
        }
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  render = (...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  };
  setLayout = (layout) => (this.#layout = layout);
  getLayout = () => this.#layout;
  setRenderer = (renderer) => {
    this.#renderer = renderer;
  };
  header = (name, value, options) => {
    if (this.finalized) {
      this.#res = new Response(this.#res.body, this.#res);
    }
    const headers = this.#res
      ? this.#res.headers
      : (this.#preparedHeaders ??= new Headers());
    if (value === void 0) {
      headers.delete(name);
    } else if (options?.append) {
      headers.append(name, value);
    } else {
      headers.set(name, value);
    }
  };
  status = (status) => {
    this.#status = status;
  };
  set = (key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  };
  get = (key) => {
    return this.#var ? this.#var.get(key) : void 0;
  };
  get var() {
    if (!this.#var) {
      return {};
    }
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    const responseHeaders = this.#res
      ? new Headers(this.#res.headers)
      : this.#preparedHeaders ?? new Headers();
    if (typeof arg === "object" && "headers" in arg) {
      const argHeaders =
        arg.headers instanceof Headers ? arg.headers : new Headers(arg.headers);
      for (const [key, value] of argHeaders) {
        if (key.toLowerCase() === "set-cookie") {
          responseHeaders.append(key, value);
        } else {
          responseHeaders.set(key, value);
        }
      }
    }
    if (headers) {
      for (const [k, v] of Object.entries(headers)) {
        if (typeof v === "string") {
          responseHeaders.set(k, v);
        } else {
          responseHeaders.delete(k);
          for (const v2 of v) {
            responseHeaders.append(k, v2);
          }
        }
      }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return new Response(data, { status, headers: responseHeaders });
  }
  newResponse = (...args) => this.#newResponse(...args);
  body = (data, arg, headers) => this.#newResponse(data, arg, headers);
  text = (text, arg, headers) => {
    return !this.#preparedHeaders &&
      !this.#status &&
      !arg &&
      !headers &&
      !this.finalized
      ? new Response(text)
      : this.#newResponse(
          text,
          arg,
          setDefaultContentType(TEXT_PLAIN, headers)
        );
  };
  json = (object, arg, headers) => {
    return this.#newResponse(
      JSON.stringify(object),
      arg,
      setDefaultContentType("application/json", headers)
    );
  };
  html = (html, arg, headers) => {
    const res = (html2) =>
      this.#newResponse(
        html2,
        arg,
        setDefaultContentType("text/html; charset=UTF-8", headers)
      );
    return typeof html === "object"
      ? resolveCallback(
          html,
          HtmlEscapedCallbackPhase.Stringify,
          false,
          {}
        ).then(res)
      : res(html);
  };
  redirect = (location, status) => {
    const locationString = String(location);
    this.header(
      "Location",
      !/[^\x00-\xFF]/.test(locationString)
        ? locationString
        : encodeURI(locationString)
    );
    return this.newResponse(null, status ?? 302);
  };
  notFound = () => {
    this.#notFoundHandler ??= () => new Response();
    return this.#notFoundHandler(this);
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router.js
var METHOD_NAME_ALL = "ALL";
var METHOD_NAME_ALL_LOWERCASE = "all";
var METHODS = ["get", "post", "put", "delete", "options", "patch"];
var MESSAGE_MATCHER_IS_ALREADY_BUILT =
  "Can not add a route since the matcher is already built.";
var UnsupportedPathError = class extends Error {};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/constants.js
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/hono-base.js
var notFoundHandler = (c) => {
  return c.text("404 Not Found", 404);
};
var errorHandler = (err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
};
var Hono = class {
  get;
  post;
  put;
  delete;
  options;
  patch;
  all;
  on;
  use;
  router;
  getPath;
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    const allMethods = [...METHODS, METHOD_NAME_ALL_LOWERCASE];
    allMethods.forEach((method) => {
      this[method] = (args1, ...args) => {
        if (typeof args1 === "string") {
          this.#path = args1;
        } else {
          this.#addRoute(method, this.#path, args1);
        }
        args.forEach((handler) => {
          this.#addRoute(method, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          handlers.map((handler) => {
            this.#addRoute(m.toUpperCase(), this.#path, handler);
          });
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string") {
        this.#path = arg1;
      } else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute(METHOD_NAME_ALL, this.#path, handler);
      });
      return this;
    };
    const { strict, ...optionsWithoutStrict } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath =
      strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new Hono({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  errorHandler = errorHandler;
  route(path, app2) {
    const subApp = this.basePath(path);
    app2.routes.map((r) => {
      let handler;
      if (app2.errorHandler === errorHandler) {
        handler = r.handler;
      } else {
        handler = async (c, next) =>
          (await compose([], app2.errorHandler)(c, () => r.handler(c, next)))
            .res;
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler);
    });
    return this;
  }
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  onError = (handler) => {
    this.errorHandler = handler;
    return this;
  };
  notFound = (handler) => {
    this.#notFoundHandler = handler;
    return this;
  };
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function") {
        optionHandler = options;
      } else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false) {
          replaceRequest = (request) => request;
        } else {
          replaceRequest = options.replaceRequest;
        }
      }
    }
    const getOptions = optionHandler
      ? (c) => {
          const options2 = optionHandler(c);
          return Array.isArray(options2) ? options2 : [options2];
        }
      : (c) => {
          let executionContext = void 0;
          try {
            executionContext = c.executionCtx;
          } catch {}
          return [c.env, executionContext];
        };
    replaceRequest ||= (() => {
      const mergedPath = mergePath(this._basePath, path);
      const pathPrefixLength = mergedPath === "/" ? 0 : mergedPath.length;
      return (request) => {
        const url = new URL(request.url);
        url.pathname = url.pathname.slice(pathPrefixLength) || "/";
        return new Request(url, request);
      };
    })();
    const handler = async (c, next) => {
      const res = await applicationHandler(
        replaceRequest(c.req.raw),
        ...getOptions(c)
      );
      if (res) {
        return res;
      }
      await next();
    };
    this.#addRoute(METHOD_NAME_ALL, mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler) {
    method = method.toUpperCase();
    path = mergePath(this._basePath, path);
    const r = { basePath: this._basePath, path, method, handler };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error) {
      return this.errorHandler(err, c);
    }
    throw err;
  }
  #dispatch(request, executionCtx, env, method) {
    if (method === "HEAD") {
      return (async () =>
        new Response(
          null,
          await this.#dispatch(request, executionCtx, env, "GET")
        ))();
    }
    const path = this.getPath(request, { env });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise
        ? res
            .then(
              (resolved) =>
                resolved || (c.finalized ? c.res : this.#notFoundHandler(c))
            )
            .catch((err) => this.#handleError(err, c))
        : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(
      matchResult[0],
      this.errorHandler,
      this.#notFoundHandler
    );
    return (async () => {
      try {
        const context = await composed(c);
        if (!context.finalized) {
          throw new Error(
            "Context is not finalized. Did you forget to return a Response object or `await next()`?"
          );
        }
        return context.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  fetch = (request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  };
  request = (input, requestInit, Env, executionCtx) => {
    if (input instanceof Request) {
      return this.fetch(
        requestInit ? new Request(input, requestInit) : input,
        Env,
        executionCtx
      );
    }
    input = input.toString();
    return this.fetch(
      new Request(
        /^https?:\/\//.test(input)
          ? input
          : `http://localhost${mergePath("/", input)}`,
        requestInit
      ),
      Env,
      executionCtx
    );
  };
  fire = () => {
    addEventListener("fetch", (event) => {
      event.respondWith(
        this.#dispatch(event.request, event, void 0, event.request.method)
      );
    });
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = ".*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/.*)";
var PATH_ERROR = Symbol();
var regExpMetaChars = new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1) {
    return b.length === 1 ? (a < b ? -1 : 1) : -1;
  }
  if (b.length === 1) {
    return 1;
  }
  if (a === ONLY_WILDCARD_REG_EXP_STR || a === TAIL_WILDCARD_REG_EXP_STR) {
    return 1;
  } else if (
    b === ONLY_WILDCARD_REG_EXP_STR ||
    b === TAIL_WILDCARD_REG_EXP_STR
  ) {
    return -1;
  }
  if (a === LABEL_REG_EXP_STR) {
    return 1;
  } else if (b === LABEL_REG_EXP_STR) {
    return -1;
  }
  return a.length === b.length ? (a < b ? -1 : 1) : b.length - a.length;
}
var Node = class {
  #index;
  #varIndex;
  #children = /* @__PURE__ */ Object.create(null);
  insert(tokens, index, paramMap, context, pathErrorCheckOnly) {
    if (tokens.length === 0) {
      if (this.#index !== void 0) {
        throw PATH_ERROR;
      }
      if (pathErrorCheckOnly) {
        return;
      }
      this.#index = index;
      return;
    }
    const [token, ...restTokens] = tokens;
    const pattern =
      token === "*"
        ? restTokens.length === 0
          ? ["", "", ONLY_WILDCARD_REG_EXP_STR]
          : ["", "", LABEL_REG_EXP_STR]
        : token === "/*"
        ? ["", "", TAIL_WILDCARD_REG_EXP_STR]
        : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
    let node;
    if (pattern) {
      const name = pattern[1];
      let regexpStr = pattern[2] || LABEL_REG_EXP_STR;
      if (name && pattern[2]) {
        if (regexpStr === ".*") {
          throw PATH_ERROR;
        }
        regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
        if (/\((?!\?:)/.test(regexpStr)) {
          throw PATH_ERROR;
        }
      }
      node = this.#children[regexpStr];
      if (!node) {
        if (
          Object.keys(this.#children).some(
            (k) =>
              k !== ONLY_WILDCARD_REG_EXP_STR && k !== TAIL_WILDCARD_REG_EXP_STR
          )
        ) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[regexpStr] = new Node();
        if (name !== "") {
          node.#varIndex = context.varIndex++;
        }
      }
      if (!pathErrorCheckOnly && name !== "") {
        paramMap.push([name, node.#varIndex]);
      }
    } else {
      node = this.#children[token];
      if (!node) {
        if (
          Object.keys(this.#children).some(
            (k) =>
              k.length > 1 &&
              k !== ONLY_WILDCARD_REG_EXP_STR &&
              k !== TAIL_WILDCARD_REG_EXP_STR
          )
        ) {
          throw PATH_ERROR;
        }
        if (pathErrorCheckOnly) {
          return;
        }
        node = this.#children[token] = new Node();
      }
    }
    node.insert(restTokens, index, paramMap, context, pathErrorCheckOnly);
  }
  buildRegExpStr() {
    const childKeys = Object.keys(this.#children).sort(compareKey);
    const strList = childKeys.map((k) => {
      const c = this.#children[k];
      return (
        (typeof c.#varIndex === "number"
          ? `(${k})@${c.#varIndex}`
          : regExpMetaChars.has(k)
          ? `\\${k}`
          : k) + c.buildRegExpStr()
      );
    });
    if (typeof this.#index === "number") {
      strList.unshift(`#${this.#index}`);
    }
    if (strList.length === 0) {
      return "";
    }
    if (strList.length === 1) {
      return strList[0];
    }
    return "(?:" + strList.join("|") + ")";
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = class {
  #context = { varIndex: 0 };
  #root = new Node();
  insert(path, index, pathErrorCheckOnly) {
    const paramAssoc = [];
    const groups = [];
    for (let i = 0; ; ) {
      let replaced = false;
      path = path.replace(/\{[^}]+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced) {
        break;
      }
    }
    const tokens = path.match(/(?::[^\/]+)|(?:\/\*$)|./g) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--) {
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
      }
    }
    this.#root.insert(
      tokens,
      index,
      paramAssoc,
      this.#context,
      pathErrorCheckOnly
    );
    return paramAssoc;
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "") {
      return [/^$/, [], []];
    }
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(
      /#(\d+)|@(\d+)|\.\*\$/g,
      (_, handlerIndex, paramIndex) => {
        if (handlerIndex !== void 0) {
          indexReplacementMap[++captureIndex] = Number(handlerIndex);
          return "$()";
        }
        if (paramIndex !== void 0) {
          paramReplacementMap[Number(paramIndex)] = ++captureIndex;
          return "";
        }
        return "";
      }
    );
    return [new RegExp(`^${regexp}`), indexReplacementMap, paramReplacementMap];
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/reg-exp-router/router.js
var emptyParam = [];
var nullMatcher = [/^$/, [], /* @__PURE__ */ Object.create(null)];
var wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
function buildWildcardRegExp(path) {
  return (wildcardRegExpCache[path] ??= new RegExp(
    path === "*"
      ? ""
      : `^${path.replace(/\/\*$|([.\\+*[^\]$()])/g, (_, metaChar) =>
          metaChar ? `\\${metaChar}` : "(?:|/.*)"
        )}$`
  ));
}
function clearWildcardRegExpCache() {
  wildcardRegExpCache = /* @__PURE__ */ Object.create(null);
}
function buildMatcherFromPreprocessedRoutes(routes) {
  const trie = new Trie();
  const handlerData = [];
  if (routes.length === 0) {
    return nullMatcher;
  }
  const routesWithStaticPathFlag = routes
    .map((route) => [!/\*|\/:/.test(route[0]), ...route])
    .sort(([isStaticA, pathA], [isStaticB, pathB]) =>
      isStaticA ? 1 : isStaticB ? -1 : pathA.length - pathB.length
    );
  const staticMap = /* @__PURE__ */ Object.create(null);
  for (let i = 0, j = -1, len = routesWithStaticPathFlag.length; i < len; i++) {
    const [pathErrorCheckOnly, path, handlers] = routesWithStaticPathFlag[i];
    if (pathErrorCheckOnly) {
      staticMap[path] = [
        handlers.map(([h]) => [h, /* @__PURE__ */ Object.create(null)]),
        emptyParam
      ];
    } else {
      j++;
    }
    let paramAssoc;
    try {
      paramAssoc = trie.insert(path, j, pathErrorCheckOnly);
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
    if (pathErrorCheckOnly) {
      continue;
    }
    handlerData[j] = handlers.map(([h, paramCount]) => {
      const paramIndexMap = /* @__PURE__ */ Object.create(null);
      paramCount -= 1;
      for (; paramCount >= 0; paramCount--) {
        const [key, value] = paramAssoc[paramCount];
        paramIndexMap[key] = value;
      }
      return [h, paramIndexMap];
    });
  }
  const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
  for (let i = 0, len = handlerData.length; i < len; i++) {
    for (let j = 0, len2 = handlerData[i].length; j < len2; j++) {
      const map = handlerData[i][j]?.[1];
      if (!map) {
        continue;
      }
      const keys = Object.keys(map);
      for (let k = 0, len3 = keys.length; k < len3; k++) {
        map[keys[k]] = paramReplacementMap[map[keys[k]]];
      }
    }
  }
  const handlerMap = [];
  for (const i in indexReplacementMap) {
    handlerMap[i] = handlerData[indexReplacementMap[i]];
  }
  return [regexp, handlerMap, staticMap];
}
function findMiddleware(middleware, path) {
  if (!middleware) {
    return void 0;
  }
  for (const k of Object.keys(middleware).sort((a, b) => b.length - a.length)) {
    if (buildWildcardRegExp(k).test(path)) {
      return [...middleware[k]];
    }
  }
  return void 0;
}
var RegExpRouter = class {
  name = "RegExpRouter";
  #middleware;
  #routes;
  constructor() {
    this.#middleware = {
      [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null)
    };
    this.#routes = { [METHOD_NAME_ALL]: /* @__PURE__ */ Object.create(null) };
  }
  add(method, path, handler) {
    const middleware = this.#middleware;
    const routes = this.#routes;
    if (!middleware || !routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    if (!middleware[method]) {
      [middleware, routes].forEach((handlerMap) => {
        handlerMap[method] = /* @__PURE__ */ Object.create(null);
        Object.keys(handlerMap[METHOD_NAME_ALL]).forEach((p) => {
          handlerMap[method][p] = [...handlerMap[METHOD_NAME_ALL][p]];
        });
      });
    }
    if (path === "/*") {
      path = "*";
    }
    const paramCount = (path.match(/\/:/g) || []).length;
    if (/\*$/.test(path)) {
      const re = buildWildcardRegExp(path);
      if (method === METHOD_NAME_ALL) {
        Object.keys(middleware).forEach((m) => {
          middleware[m][path] ||=
            findMiddleware(middleware[m], path) ||
            findMiddleware(middleware[METHOD_NAME_ALL], path) ||
            [];
        });
      } else {
        middleware[method][path] ||=
          findMiddleware(middleware[method], path) ||
          findMiddleware(middleware[METHOD_NAME_ALL], path) ||
          [];
      }
      Object.keys(middleware).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(middleware[m]).forEach((p) => {
            re.test(p) && middleware[m][p].push([handler, paramCount]);
          });
        }
      });
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          Object.keys(routes[m]).forEach(
            (p) => re.test(p) && routes[m][p].push([handler, paramCount])
          );
        }
      });
      return;
    }
    const paths = checkOptionalParameter(path) || [path];
    for (let i = 0, len = paths.length; i < len; i++) {
      const path2 = paths[i];
      Object.keys(routes).forEach((m) => {
        if (method === METHOD_NAME_ALL || method === m) {
          routes[m][path2] ||= [
            ...(findMiddleware(middleware[m], path2) ||
              findMiddleware(middleware[METHOD_NAME_ALL], path2) ||
              [])
          ];
          routes[m][path2].push([handler, paramCount - len + i + 1]);
        }
      });
    }
  }
  match(method, path) {
    clearWildcardRegExpCache();
    const matchers = this.#buildAllMatchers();
    this.match = (method2, path2) => {
      const matcher = matchers[method2] || matchers[METHOD_NAME_ALL];
      const staticMatch = matcher[2][path2];
      if (staticMatch) {
        return staticMatch;
      }
      const match = path2.match(matcher[0]);
      if (!match) {
        return [[], emptyParam];
      }
      const index = match.indexOf("", 1);
      return [matcher[1][index], match];
    };
    return this.match(method, path);
  }
  #buildAllMatchers() {
    const matchers = /* @__PURE__ */ Object.create(null);
    Object.keys(this.#routes)
      .concat(Object.keys(this.#middleware))
      .forEach((method) => {
        matchers[method] ||= this.#buildMatcher(method);
      });
    this.#middleware = this.#routes = void 0;
    return matchers;
  }
  #buildMatcher(method) {
    const routes = [];
    let hasOwnRoute = method === METHOD_NAME_ALL;
    [this.#middleware, this.#routes].forEach((r) => {
      const ownRoute = r[method]
        ? Object.keys(r[method]).map((path) => [path, r[method][path]])
        : [];
      if (ownRoute.length !== 0) {
        hasOwnRoute ||= true;
        routes.push(...ownRoute);
      } else if (method !== METHOD_NAME_ALL) {
        routes.push(
          ...Object.keys(r[METHOD_NAME_ALL]).map((path) => [
            path,
            r[METHOD_NAME_ALL][path]
          ])
        );
      }
    });
    if (!hasOwnRoute) {
      return null;
    } else {
      return buildMatcherFromPreprocessedRoutes(routes);
    }
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = class {
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init2) {
    this.#routers = init2.routers;
  }
  add(method, path, handler) {
    if (!this.#routes) {
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    }
    this.#routes.push([method, path, handler]);
  }
  match(method, path) {
    if (!this.#routes) {
      throw new Error("Fatal error");
    }
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) {
          router.add(...routes[i2]);
        }
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError) {
          continue;
        }
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len) {
      throw new Error("Fatal error");
    }
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1) {
      throw new Error("No active router has been determined yet.");
    }
    return this.#routers[0];
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/trie-router/node.js
var emptyParams = /* @__PURE__ */ Object.create(null);
var Node2 = class {
  #methods;
  #children;
  #patterns;
  #order = 0;
  #params = emptyParams;
  constructor(method, handler, children) {
    this.#children = children || /* @__PURE__ */ Object.create(null);
    this.#methods = [];
    if (method && handler) {
      const m = /* @__PURE__ */ Object.create(null);
      m[method] = { handler, possibleKeys: [], score: 0 };
      this.#methods = [m];
    }
    this.#patterns = [];
  }
  insert(method, path, handler) {
    this.#order = ++this.#order;
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const p = parts[i];
      const nextP = parts[i + 1];
      const pattern = getPattern(p, nextP);
      const key = Array.isArray(pattern) ? pattern[0] : p;
      if (key in curNode.#children) {
        curNode = curNode.#children[key];
        if (pattern) {
          possibleKeys.push(pattern[1]);
        }
        continue;
      }
      curNode.#children[key] = new Node2();
      if (pattern) {
        curNode.#patterns.push(pattern);
        possibleKeys.push(pattern[1]);
      }
      curNode = curNode.#children[key];
    }
    curNode.#methods.push({
      [method]: {
        handler,
        possibleKeys: possibleKeys.filter((v, i, a) => a.indexOf(v) === i),
        score: this.#order
      }
    });
    return curNode;
  }
  #getHandlerSets(node, method, nodeParams, params) {
    const handlerSets = [];
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m[METHOD_NAME_ALL];
      const processedSet = {};
      if (handlerSet !== void 0) {
        handlerSet.params = /* @__PURE__ */ Object.create(null);
        handlerSets.push(handlerSet);
        if (nodeParams !== emptyParams || (params && params !== emptyParams)) {
          for (
            let i2 = 0, len2 = handlerSet.possibleKeys.length;
            i2 < len2;
            i2++
          ) {
            const key = handlerSet.possibleKeys[i2];
            const processed = processedSet[handlerSet.score];
            handlerSet.params[key] =
              params?.[key] && !processed
                ? params[key]
                : nodeParams[key] ?? params?.[key];
            processedSet[handlerSet.score] = true;
          }
        }
      }
    }
    return handlerSets;
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    const curNode = this;
    let curNodes = [curNode];
    const parts = splitPath(path);
    const curNodesQueue = [];
    for (let i = 0, len = parts.length; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"]) {
              handlerSets.push(
                ...this.#getHandlerSets(
                  nextNode.#children["*"],
                  method,
                  node.#params
                )
              );
            }
            handlerSets.push(
              ...this.#getHandlerSets(nextNode, method, node.#params)
            );
          } else {
            tempNodes.push(nextNode);
          }
        }
        for (let k = 0, len3 = node.#patterns.length; k < len3; k++) {
          const pattern = node.#patterns[k];
          const params =
            node.#params === emptyParams ? {} : { ...node.#params };
          if (pattern === "*") {
            const astNode = node.#children["*"];
            if (astNode) {
              handlerSets.push(
                ...this.#getHandlerSets(astNode, method, node.#params)
              );
              astNode.#params = params;
              tempNodes.push(astNode);
            }
            continue;
          }
          const [key, name, matcher] = pattern;
          if (!part && !(matcher instanceof RegExp)) {
            continue;
          }
          const child = node.#children[key];
          const restPathString = parts.slice(i).join("/");
          if (matcher instanceof RegExp) {
            const m = matcher.exec(restPathString);
            if (m) {
              params[name] = m[0];
              handlerSets.push(
                ...this.#getHandlerSets(child, method, node.#params, params)
              );
              if (Object.keys(child.#children).length) {
                child.#params = params;
                const componentCount = m[0].match(/\//)?.length ?? 0;
                const targetCurNodes = (curNodesQueue[componentCount] ||= []);
                targetCurNodes.push(child);
              }
              continue;
            }
          }
          if (matcher === true || matcher.test(part)) {
            params[name] = part;
            if (isLast) {
              handlerSets.push(
                ...this.#getHandlerSets(child, method, params, node.#params)
              );
              if (child.#children["*"]) {
                handlerSets.push(
                  ...this.#getHandlerSets(
                    child.#children["*"],
                    method,
                    params,
                    node.#params
                  )
                );
              }
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      curNodes = tempNodes.concat(curNodesQueue.shift() ?? []);
    }
    if (handlerSets.length > 1) {
      handlerSets.sort((a, b) => {
        return a.score - b.score;
      });
    }
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = class {
  name = "TrieRouter";
  #node;
  constructor() {
    this.#node = new Node2();
  }
  add(method, path, handler) {
    const results = checkOptionalParameter(path);
    if (results) {
      for (let i = 0, len = results.length; i < len; i++) {
        this.#node.insert(method, results[i], handler);
      }
      return;
    }
    this.#node.insert(method, path, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/hono.js
var Hono2 = class extends Hono {
  constructor(options = {}) {
    super(options);
    this.router =
      options.router ??
      new SmartRouter({
        routers: [new RegExpRouter(), new TrieRouter()]
      });
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/middleware/cors/index.js
var cors = (options) => {
  const defaults = {
    origin: "*",
    allowMethods: ["GET", "HEAD", "PUT", "POST", "DELETE", "PATCH"],
    allowHeaders: [],
    exposeHeaders: []
  };
  const opts = {
    ...defaults,
    ...options
  };
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*") {
        return () => optsOrigin;
      } else {
        return (origin) => (optsOrigin === origin ? origin : null);
      }
    } else if (typeof optsOrigin === "function") {
      return optsOrigin;
    } else {
      return (origin) => (optsOrigin.includes(origin) ? origin : null);
    }
  })(opts.origin);
  const findAllowMethods = ((optsAllowMethods) => {
    if (typeof optsAllowMethods === "function") {
      return optsAllowMethods;
    } else if (Array.isArray(optsAllowMethods)) {
      return () => optsAllowMethods;
    } else {
      return () => [];
    }
  })(opts.allowMethods);
  return async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    const allowOrigin = findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin) {
      set("Access-Control-Allow-Origin", allowOrigin);
    }
    if (opts.origin !== "*") {
      const existingVary = c.req.header("Vary");
      if (existingVary) {
        set("Vary", existingVary);
      } else {
        set("Vary", "Origin");
      }
    }
    if (opts.credentials) {
      set("Access-Control-Allow-Credentials", "true");
    }
    if (opts.exposeHeaders?.length) {
      set("Access-Control-Expose-Headers", opts.exposeHeaders.join(","));
    }
    if (c.req.method === "OPTIONS") {
      if (opts.maxAge != null) {
        set("Access-Control-Max-Age", opts.maxAge.toString());
      }
      const allowMethods = findAllowMethods(c.req.header("origin") || "", c);
      if (allowMethods.length) {
        set("Access-Control-Allow-Methods", allowMethods.join(","));
      }
      let headers = opts.allowHeaders;
      if (!headers?.length) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders) {
          headers = requestHeaders.split(/\s*,\s*/);
        }
      }
      if (headers?.length) {
        set("Access-Control-Allow-Headers", headers.join(","));
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/http-exception.js
var HTTPException = class extends Error {
  res;
  status;
  constructor(status = 500, options) {
    super(options?.message, { cause: options?.cause });
    this.res = options?.res;
    this.status = status;
  }
  getResponse() {
    if (this.res) {
      const newResponse = new Response(this.res.body, {
        status: this.status,
        headers: this.res.headers
      });
      return newResponse;
    }
    return new Response(this.message, {
      status: this.status
    });
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/ipaddr.js
var expandIPv6 = (ipV6) => {
  const sections = ipV6.split(":");
  if (IPV4_REGEX.test(sections.at(-1))) {
    sections.splice(
      -1,
      1,
      ...convertIPv6BinaryToString(convertIPv4ToBinary(sections.at(-1)))
        .substring(2)
        .split(":")
    );
  }
  for (let i = 0; i < sections.length; i++) {
    const node = sections[i];
    if (node !== "") {
      sections[i] = node.padStart(4, "0");
    } else {
      sections[i + 1] === "" && sections.splice(i + 1, 1);
      sections[i] = new Array(8 - sections.length + 1).fill("0000").join(":");
    }
  }
  return sections.join(":");
};
var IPV4_REGEX = /^[0-9]{0,3}\.[0-9]{0,3}\.[0-9]{0,3}\.[0-9]{0,3}$/;
var distinctRemoteAddr = (remoteAddr) => {
  if (IPV4_REGEX.test(remoteAddr)) {
    return "IPv4";
  }
  if (remoteAddr.includes(":")) {
    return "IPv6";
  }
};
var convertIPv4ToBinary = (ipv4) => {
  const parts = ipv4.split(".");
  let result = 0n;
  for (let i = 0; i < 4; i++) {
    result <<= 8n;
    result += BigInt(parts[i]);
  }
  return result;
};
var convertIPv6ToBinary = (ipv6) => {
  const sections = expandIPv6(ipv6).split(":");
  let result = 0n;
  for (let i = 0; i < 8; i++) {
    result <<= 16n;
    result += BigInt(parseInt(sections[i], 16));
  }
  return result;
};
var convertIPv4BinaryToString = (ipV4) => {
  const sections = [];
  for (let i = 0; i < 4; i++) {
    sections.push((ipV4 >> BigInt(8 * (3 - i))) & 0xffn);
  }
  return sections.join(".");
};
var convertIPv6BinaryToString = (ipV6) => {
  if (ipV6 >> 32n === 0xffffn) {
    return `::ffff:${convertIPv4BinaryToString(ipV6 & 0xffffffffn)}`;
  }
  const sections = [];
  for (let i = 0; i < 8; i++) {
    sections.push(((ipV6 >> BigInt(16 * (7 - i))) & 0xffffn).toString(16));
  }
  let currentZeroStart = -1;
  let maxZeroStart = -1;
  let maxZeroEnd = -1;
  for (let i = 0; i < 8; i++) {
    if (sections[i] === "0") {
      if (currentZeroStart === -1) {
        currentZeroStart = i;
      }
    } else {
      if (currentZeroStart > -1) {
        if (i - currentZeroStart > maxZeroEnd - maxZeroStart) {
          maxZeroStart = currentZeroStart;
          maxZeroEnd = i;
        }
        currentZeroStart = -1;
      }
    }
  }
  if (currentZeroStart > -1) {
    if (8 - currentZeroStart > maxZeroEnd - maxZeroStart) {
      maxZeroStart = currentZeroStart;
      maxZeroEnd = 8;
    }
  }
  if (maxZeroStart !== -1) {
    sections.splice(maxZeroStart, maxZeroEnd - maxZeroStart, ":");
  }
  return sections.join(":").replace(/:{2,}/g, "::");
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/middleware/ip-restriction/index.js
var IS_CIDR_NOTATION_REGEX = /\/[0-9]{0,3}$/;
var buildMatcher = (rules) => {
  const functionRules = [];
  const staticRules = /* @__PURE__ */ new Set();
  const cidrRules = [];
  for (let rule of rules) {
    if (rule === "*") {
      return () => true;
    } else if (typeof rule === "function") {
      functionRules.push(rule);
    } else {
      if (IS_CIDR_NOTATION_REGEX.test(rule)) {
        const separatedRule = rule.split("/");
        const addrStr = separatedRule[0];
        const type2 = distinctRemoteAddr(addrStr);
        if (type2 === void 0) {
          throw new TypeError(`Invalid rule: ${rule}`);
        }
        const isIPv4 = type2 === "IPv4";
        const prefix = parseInt(separatedRule[1]);
        if (isIPv4 ? prefix === 32 : prefix === 128) {
          rule = addrStr;
        } else {
          const addr = (isIPv4 ? convertIPv4ToBinary : convertIPv6ToBinary)(
            addrStr
          );
          const mask =
            ((1n << BigInt(prefix)) - 1n) <<
            BigInt((isIPv4 ? 32 : 128) - prefix);
          cidrRules.push([isIPv4, addr & mask, mask]);
          continue;
        }
      }
      const type = distinctRemoteAddr(rule);
      if (type === void 0) {
        throw new TypeError(`Invalid rule: ${rule}`);
      }
      staticRules.add(
        type === "IPv4"
          ? rule
          : convertIPv6BinaryToString(convertIPv6ToBinary(rule))
      );
    }
  }
  return (remote) => {
    if (staticRules.has(remote.addr)) {
      return true;
    }
    for (const [isIPv4, addr, mask] of cidrRules) {
      if (isIPv4 !== remote.isIPv4) {
        continue;
      }
      const remoteAddr = (remote.binaryAddr ||= (
        isIPv4 ? convertIPv4ToBinary : convertIPv6ToBinary
      )(remote.addr));
      if ((remoteAddr & mask) === addr) {
        return true;
      }
    }
    for (const rule of functionRules) {
      if (rule({ addr: remote.addr, type: remote.type })) {
        return true;
      }
    }
    return false;
  };
};
var ipRestriction = (getIP, { denyList = [], allowList = [] }, onError) => {
  const allowLength = allowList.length;
  const denyMatcher = buildMatcher(denyList);
  const allowMatcher = buildMatcher(allowList);
  const blockError = (c) =>
    new HTTPException(403, {
      res: c.text("Forbidden", {
        status: 403
      })
    });
  return async function ipRestriction2(c, next) {
    const connInfo = getIP(c);
    const addr =
      typeof connInfo === "string" ? connInfo : connInfo.remote.address;
    if (!addr) {
      throw blockError(c);
    }
    const type =
      (typeof connInfo !== "string" && connInfo.remote.addressType) ||
      distinctRemoteAddr(addr);
    const remoteData = { addr, type, isIPv4: type === "IPv4" };
    if (denyMatcher(remoteData)) {
      if (onError) {
        return onError({ addr, type }, c);
      }
      throw blockError(c);
    }
    if (allowMatcher(remoteData)) {
      return await next();
    }
    if (allowLength === 0) {
      return await next();
    } else {
      if (onError) {
        return await onError({ addr, type }, c);
      }
      throw blockError(c);
    }
  };
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/cookie.js
var algorithm = { name: "HMAC", hash: "SHA-256" };
var getCryptoKey = async (secret) => {
  const secretBuf =
    typeof secret === "string" ? new TextEncoder().encode(secret) : secret;
  return await crypto.subtle.importKey("raw", secretBuf, algorithm, false, [
    "sign",
    "verify"
  ]);
};
var verifySignature = async (base64Signature, value, secret) => {
  try {
    const signatureBinStr = atob(base64Signature);
    const signature = new Uint8Array(signatureBinStr.length);
    for (let i = 0, len = signatureBinStr.length; i < len; i++) {
      signature[i] = signatureBinStr.charCodeAt(i);
    }
    return await crypto.subtle.verify(
      algorithm,
      secret,
      signature,
      new TextEncoder().encode(value)
    );
  } catch {
    return false;
  }
};
var validCookieNameRegEx = /^[\w!#$%&'*.^`|~+-]+$/;
var validCookieValueRegEx = /^[ !#-:<-[\]-~]*$/;
var parse = (cookie, name) => {
  if (name && cookie.indexOf(name) === -1) {
    return {};
  }
  const pairs = cookie.trim().split(";");
  const parsedCookie = {};
  for (let pairStr of pairs) {
    pairStr = pairStr.trim();
    const valueStartPos = pairStr.indexOf("=");
    if (valueStartPos === -1) {
      continue;
    }
    const cookieName = pairStr.substring(0, valueStartPos).trim();
    if (
      (name && name !== cookieName) ||
      !validCookieNameRegEx.test(cookieName)
    ) {
      continue;
    }
    let cookieValue = pairStr.substring(valueStartPos + 1).trim();
    if (cookieValue.startsWith('"') && cookieValue.endsWith('"')) {
      cookieValue = cookieValue.slice(1, -1);
    }
    if (validCookieValueRegEx.test(cookieValue)) {
      parsedCookie[cookieName] =
        cookieValue.indexOf("%") !== -1
          ? tryDecode(cookieValue, decodeURIComponent_)
          : cookieValue;
      if (name) {
        break;
      }
    }
  }
  return parsedCookie;
};
var parseSigned = async (cookie, secret, name) => {
  const parsedCookie = {};
  const secretKey = await getCryptoKey(secret);
  for (const [key, value] of Object.entries(parse(cookie, name))) {
    const signatureStartPos = value.lastIndexOf(".");
    if (signatureStartPos < 1) {
      continue;
    }
    const signedValue = value.substring(0, signatureStartPos);
    const signature = value.substring(signatureStartPos + 1);
    if (signature.length !== 44 || !signature.endsWith("=")) {
      continue;
    }
    const isVerified = await verifySignature(signature, signedValue, secretKey);
    parsedCookie[key] = isVerified ? signedValue : false;
  }
  return parsedCookie;
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/cookie/index.js
var getCookie = (c, key, prefix) => {
  const cookie = c.req.raw.headers.get("Cookie");
  if (typeof key === "string") {
    if (!cookie) {
      return void 0;
    }
    let finalKey = key;
    if (prefix === "secure") {
      finalKey = "__Secure-" + key;
    } else if (prefix === "host") {
      finalKey = "__Host-" + key;
    }
    const obj2 = parse(cookie, finalKey);
    return obj2[finalKey];
  }
  if (!cookie) {
    return {};
  }
  const obj = parse(cookie);
  return obj;
};
var getSignedCookie = async (c, secret, key, prefix) => {
  const cookie = c.req.raw.headers.get("Cookie");
  if (typeof key === "string") {
    if (!cookie) {
      return void 0;
    }
    let finalKey = key;
    if (prefix === "secure") {
      finalKey = "__Secure-" + key;
    } else if (prefix === "host") {
      finalKey = "__Host-" + key;
    }
    const obj2 = await parseSigned(cookie, secret, finalKey);
    return obj2[finalKey];
  }
  if (!cookie) {
    return {};
  }
  const obj = await parseSigned(cookie, secret);
  return obj;
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/encode.js
var decodeBase64Url = (str) => {
  return decodeBase64(
    str.replace(/_|-/g, (m) => ({ _: "/", "-": "+" }[m] ?? m))
  );
};
var encodeBase64Url = (buf) =>
  encodeBase64(buf).replace(/\/|\+/g, (m) => ({ "/": "_", "+": "-" }[m] ?? m));
var encodeBase64 = (buf) => {
  let binary = "";
  const bytes = new Uint8Array(buf);
  for (let i = 0, len = bytes.length; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};
var decodeBase64 = (str) => {
  const binary = atob(str);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  const half = binary.length / 2;
  for (let i = 0, j = binary.length - 1; i <= half; i++, j--) {
    bytes[i] = binary.charCodeAt(i);
    bytes[j] = binary.charCodeAt(j);
  }
  return bytes;
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/jwt/jwa.js
var AlgorithmTypes = /* @__PURE__ */ ((AlgorithmTypes2) => {
  AlgorithmTypes2["HS256"] = "HS256";
  AlgorithmTypes2["HS384"] = "HS384";
  AlgorithmTypes2["HS512"] = "HS512";
  AlgorithmTypes2["RS256"] = "RS256";
  AlgorithmTypes2["RS384"] = "RS384";
  AlgorithmTypes2["RS512"] = "RS512";
  AlgorithmTypes2["PS256"] = "PS256";
  AlgorithmTypes2["PS384"] = "PS384";
  AlgorithmTypes2["PS512"] = "PS512";
  AlgorithmTypes2["ES256"] = "ES256";
  AlgorithmTypes2["ES384"] = "ES384";
  AlgorithmTypes2["ES512"] = "ES512";
  AlgorithmTypes2["EdDSA"] = "EdDSA";
  return AlgorithmTypes2;
})(AlgorithmTypes || {});

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/adapter/index.js
var knownUserAgents = {
  deno: "Deno",
  bun: "Bun",
  workerd: "Cloudflare-Workers",
  node: "Node.js"
};
var getRuntimeKey = () => {
  const global2 = globalThis;
  const userAgentSupported =
    typeof navigator !== "undefined" && typeof navigator.userAgent === "string";
  if (userAgentSupported) {
    for (const [runtimeKey, userAgent] of Object.entries(knownUserAgents)) {
      if (checkUserAgentEquals(userAgent)) {
        return runtimeKey;
      }
    }
  }
  if (typeof global2?.EdgeRuntime === "string") {
    return "edge-light";
  }
  if (global2?.fastly !== void 0) {
    return "fastly";
  }
  if (global2?.process?.release?.name === "node") {
    return "node";
  }
  return "other";
};
var checkUserAgentEquals = (platform) => {
  const userAgent = navigator.userAgent;
  return userAgent.startsWith(platform);
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/jwt/types.js
var JwtAlgorithmNotImplemented = class extends Error {
  constructor(alg) {
    super(`${alg} is not an implemented algorithm`);
    this.name = "JwtAlgorithmNotImplemented";
  }
};
var JwtTokenInvalid = class extends Error {
  constructor(token) {
    super(`invalid JWT token: ${token}`);
    this.name = "JwtTokenInvalid";
  }
};
var JwtTokenNotBefore = class extends Error {
  constructor(token) {
    super(`token (${token}) is being used before it's valid`);
    this.name = "JwtTokenNotBefore";
  }
};
var JwtTokenExpired = class extends Error {
  constructor(token) {
    super(`token (${token}) expired`);
    this.name = "JwtTokenExpired";
  }
};
var JwtTokenIssuedAt = class extends Error {
  constructor(currentTimestamp, iat) {
    super(
      `Invalid "iat" claim, must be a valid number lower than "${currentTimestamp}" (iat: "${iat}")`
    );
    this.name = "JwtTokenIssuedAt";
  }
};
var JwtTokenIssuer = class extends Error {
  constructor(expected, iss) {
    super(`expected issuer "${expected}", got ${iss ? `"${iss}"` : "none"} `);
    this.name = "JwtTokenIssuer";
  }
};
var JwtHeaderInvalid = class extends Error {
  constructor(header) {
    super(`jwt header is invalid: ${JSON.stringify(header)}`);
    this.name = "JwtHeaderInvalid";
  }
};
var JwtHeaderRequiresKid = class extends Error {
  constructor(header) {
    super(`required "kid" in jwt header: ${JSON.stringify(header)}`);
    this.name = "JwtHeaderRequiresKid";
  }
};
var JwtTokenSignatureMismatched = class extends Error {
  constructor(token) {
    super(`token(${token}) signature mismatched`);
    this.name = "JwtTokenSignatureMismatched";
  }
};
var CryptoKeyUsage = /* @__PURE__ */ ((CryptoKeyUsage2) => {
  CryptoKeyUsage2["Encrypt"] = "encrypt";
  CryptoKeyUsage2["Decrypt"] = "decrypt";
  CryptoKeyUsage2["Sign"] = "sign";
  CryptoKeyUsage2["Verify"] = "verify";
  CryptoKeyUsage2["DeriveKey"] = "deriveKey";
  CryptoKeyUsage2["DeriveBits"] = "deriveBits";
  CryptoKeyUsage2["WrapKey"] = "wrapKey";
  CryptoKeyUsage2["UnwrapKey"] = "unwrapKey";
  return CryptoKeyUsage2;
})(CryptoKeyUsage || {});

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/jwt/utf8.js
var utf8Encoder = new TextEncoder();
var utf8Decoder = new TextDecoder();

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/jwt/jws.js
async function signing(privateKey, alg, data) {
  const algorithm2 = getKeyAlgorithm(alg);
  const cryptoKey = await importPrivateKey(privateKey, algorithm2);
  return await crypto.subtle.sign(algorithm2, cryptoKey, data);
}
async function verifying(publicKey, alg, signature, data) {
  const algorithm2 = getKeyAlgorithm(alg);
  const cryptoKey = await importPublicKey(publicKey, algorithm2);
  return await crypto.subtle.verify(algorithm2, cryptoKey, signature, data);
}
function pemToBinary(pem) {
  return decodeBase64(pem.replace(/-+(BEGIN|END).*/g, "").replace(/\s/g, ""));
}
async function importPrivateKey(key, alg) {
  if (!crypto.subtle || !crypto.subtle.importKey) {
    throw new Error(
      "`crypto.subtle.importKey` is undefined. JWT auth middleware requires it."
    );
  }
  if (isCryptoKey(key)) {
    if (key.type !== "private" && key.type !== "secret") {
      throw new Error(
        `unexpected key type: CryptoKey.type is ${key.type}, expected private or secret`
      );
    }
    return key;
  }
  const usages = [CryptoKeyUsage.Sign];
  if (typeof key === "object") {
    return await crypto.subtle.importKey("jwk", key, alg, false, usages);
  }
  if (key.includes("PRIVATE")) {
    return await crypto.subtle.importKey(
      "pkcs8",
      pemToBinary(key),
      alg,
      false,
      usages
    );
  }
  return await crypto.subtle.importKey(
    "raw",
    utf8Encoder.encode(key),
    alg,
    false,
    usages
  );
}
async function importPublicKey(key, alg) {
  if (!crypto.subtle || !crypto.subtle.importKey) {
    throw new Error(
      "`crypto.subtle.importKey` is undefined. JWT auth middleware requires it."
    );
  }
  if (isCryptoKey(key)) {
    if (key.type === "public" || key.type === "secret") {
      return key;
    }
    key = await exportPublicJwkFrom(key);
  }
  if (typeof key === "string" && key.includes("PRIVATE")) {
    const privateKey = await crypto.subtle.importKey(
      "pkcs8",
      pemToBinary(key),
      alg,
      true,
      [CryptoKeyUsage.Sign]
    );
    key = await exportPublicJwkFrom(privateKey);
  }
  const usages = [CryptoKeyUsage.Verify];
  if (typeof key === "object") {
    return await crypto.subtle.importKey("jwk", key, alg, false, usages);
  }
  if (key.includes("PUBLIC")) {
    return await crypto.subtle.importKey(
      "spki",
      pemToBinary(key),
      alg,
      false,
      usages
    );
  }
  return await crypto.subtle.importKey(
    "raw",
    utf8Encoder.encode(key),
    alg,
    false,
    usages
  );
}
async function exportPublicJwkFrom(privateKey) {
  if (privateKey.type !== "private") {
    throw new Error(`unexpected key type: ${privateKey.type}`);
  }
  if (!privateKey.extractable) {
    throw new Error("unexpected private key is unextractable");
  }
  const jwk = await crypto.subtle.exportKey("jwk", privateKey);
  const { kty } = jwk;
  const { alg, e, n } = jwk;
  const { crv, x, y } = jwk;
  return { kty, alg, e, n, crv, x, y, key_ops: [CryptoKeyUsage.Verify] };
}
function getKeyAlgorithm(name) {
  switch (name) {
    case "HS256":
      return {
        name: "HMAC",
        hash: {
          name: "SHA-256"
        }
      };
    case "HS384":
      return {
        name: "HMAC",
        hash: {
          name: "SHA-384"
        }
      };
    case "HS512":
      return {
        name: "HMAC",
        hash: {
          name: "SHA-512"
        }
      };
    case "RS256":
      return {
        name: "RSASSA-PKCS1-v1_5",
        hash: {
          name: "SHA-256"
        }
      };
    case "RS384":
      return {
        name: "RSASSA-PKCS1-v1_5",
        hash: {
          name: "SHA-384"
        }
      };
    case "RS512":
      return {
        name: "RSASSA-PKCS1-v1_5",
        hash: {
          name: "SHA-512"
        }
      };
    case "PS256":
      return {
        name: "RSA-PSS",
        hash: {
          name: "SHA-256"
        },
        saltLength: 32
      };
    case "PS384":
      return {
        name: "RSA-PSS",
        hash: {
          name: "SHA-384"
        },
        saltLength: 48
      };
    case "PS512":
      return {
        name: "RSA-PSS",
        hash: {
          name: "SHA-512"
        },
        saltLength: 64
      };
    case "ES256":
      return {
        name: "ECDSA",
        hash: {
          name: "SHA-256"
        },
        namedCurve: "P-256"
      };
    case "ES384":
      return {
        name: "ECDSA",
        hash: {
          name: "SHA-384"
        },
        namedCurve: "P-384"
      };
    case "ES512":
      return {
        name: "ECDSA",
        hash: {
          name: "SHA-512"
        },
        namedCurve: "P-521"
      };
    case "EdDSA":
      return {
        name: "Ed25519",
        namedCurve: "Ed25519"
      };
    default:
      throw new JwtAlgorithmNotImplemented(name);
  }
}
function isCryptoKey(key) {
  const runtime = getRuntimeKey();
  if (runtime === "node" && !!crypto.webcrypto) {
    return key instanceof crypto.webcrypto.CryptoKey;
  }
  return key instanceof CryptoKey;
}

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/jwt/jwt.js
var encodeJwtPart = (part) =>
  encodeBase64Url(utf8Encoder.encode(JSON.stringify(part)).buffer).replace(
    /=/g,
    ""
  );
var encodeSignaturePart = (buf) => encodeBase64Url(buf).replace(/=/g, "");
var decodeJwtPart = (part) =>
  JSON.parse(utf8Decoder.decode(decodeBase64Url(part)));
function isTokenHeader(obj) {
  if (typeof obj === "object" && obj !== null) {
    const objWithAlg = obj;
    return (
      "alg" in objWithAlg &&
      Object.values(AlgorithmTypes).includes(objWithAlg.alg) &&
      (!("typ" in objWithAlg) || objWithAlg.typ === "JWT")
    );
  }
  return false;
}
var sign = async (payload, privateKey, alg = "HS256") => {
  const encodedPayload = encodeJwtPart(payload);
  let encodedHeader;
  if (typeof privateKey === "object" && "alg" in privateKey) {
    alg = privateKey.alg;
    encodedHeader = encodeJwtPart({ alg, typ: "JWT", kid: privateKey.kid });
  } else {
    encodedHeader = encodeJwtPart({ alg, typ: "JWT" });
  }
  const partialToken = `${encodedHeader}.${encodedPayload}`;
  const signaturePart = await signing(
    privateKey,
    alg,
    utf8Encoder.encode(partialToken)
  );
  const signature = encodeSignaturePart(signaturePart);
  return `${partialToken}.${signature}`;
};
var verify = async (token, publicKey, algOrOptions) => {
  const optsIn =
    typeof algOrOptions === "string"
      ? { alg: algOrOptions }
      : algOrOptions || {};
  const opts = {
    alg: optsIn.alg ?? "HS256",
    iss: optsIn.iss,
    nbf: optsIn.nbf ?? true,
    exp: optsIn.exp ?? true,
    iat: optsIn.iat ?? true
  };
  const tokenParts = token.split(".");
  if (tokenParts.length !== 3) {
    throw new JwtTokenInvalid(token);
  }
  const { header, payload } = decode(token);
  if (!isTokenHeader(header)) {
    throw new JwtHeaderInvalid(header);
  }
  const now = (Date.now() / 1e3) | 0;
  if (opts.nbf && payload.nbf && payload.nbf > now) {
    throw new JwtTokenNotBefore(token);
  }
  if (opts.exp && payload.exp && payload.exp <= now) {
    throw new JwtTokenExpired(token);
  }
  if (opts.iat && payload.iat && now < payload.iat) {
    throw new JwtTokenIssuedAt(now, payload.iat);
  }
  if (opts.iss) {
    if (!payload.iss) {
      throw new JwtTokenIssuer(opts.iss, null);
    }
    if (typeof opts.iss === "string" && payload.iss !== opts.iss) {
      throw new JwtTokenIssuer(opts.iss, payload.iss);
    }
    if (opts.iss instanceof RegExp && !opts.iss.test(payload.iss)) {
      throw new JwtTokenIssuer(opts.iss, payload.iss);
    }
  }
  const headerPayload = token.substring(0, token.lastIndexOf("."));
  const verified = await verifying(
    publicKey,
    opts.alg,
    decodeBase64Url(tokenParts[2]),
    utf8Encoder.encode(headerPayload)
  );
  if (!verified) {
    throw new JwtTokenSignatureMismatched(token);
  }
  return payload;
};
var verifyWithJwks = async (token, options, init2) => {
  const verifyOpts = options.verification || {};
  const header = decodeHeader(token);
  if (!isTokenHeader(header)) {
    throw new JwtHeaderInvalid(header);
  }
  if (!header.kid) {
    throw new JwtHeaderRequiresKid(header);
  }
  if (options.jwks_uri) {
    const response = await fetch(options.jwks_uri, init2);
    if (!response.ok) {
      throw new Error(`failed to fetch JWKS from ${options.jwks_uri}`);
    }
    const data = await response.json();
    if (!data.keys) {
      throw new Error('invalid JWKS response. "keys" field is missing');
    }
    if (!Array.isArray(data.keys)) {
      throw new Error('invalid JWKS response. "keys" field is not an array');
    }
    if (options.keys) {
      options.keys.push(...data.keys);
    } else {
      options.keys = data.keys;
    }
  } else if (!options.keys) {
    throw new Error(
      'verifyWithJwks requires options for either "keys" or "jwks_uri" or both'
    );
  }
  const matchingKey = options.keys.find((key) => key.kid === header.kid);
  if (!matchingKey) {
    throw new JwtTokenInvalid(token);
  }
  return await verify(token, matchingKey, {
    alg: matchingKey.alg || header.alg,
    ...verifyOpts
  });
};
var decode = (token) => {
  try {
    const [h, p] = token.split(".");
    const header = decodeJwtPart(h);
    const payload = decodeJwtPart(p);
    return {
      header,
      payload
    };
  } catch {
    throw new JwtTokenInvalid(token);
  }
};
var decodeHeader = (token) => {
  try {
    const [h] = token.split(".");
    return decodeJwtPart(h);
  } catch {
    throw new JwtTokenInvalid(token);
  }
};

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/utils/jwt/index.js
var Jwt = { sign, verify, decode, verifyWithJwks };

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/middleware/jwt/jwt.js
var jwt = (options) => {
  const verifyOpts = options.verification || {};
  if (!options || !options.secret) {
    throw new Error('JWT auth middleware requires options for "secret"');
  }
  if (!crypto.subtle || !crypto.subtle.importKey) {
    throw new Error(
      "`crypto.subtle.importKey` is undefined. JWT auth middleware requires it."
    );
  }
  return async function jwt2(ctx, next) {
    const headerName = options.headerName || "Authorization";
    const credentials = ctx.req.raw.headers.get(headerName);
    let token;
    if (credentials) {
      const parts = credentials.split(/\s+/);
      if (parts.length !== 2) {
        const errDescription = "invalid credentials structure";
        throw new HTTPException(401, {
          message: errDescription,
          res: unauthorizedResponse({
            ctx,
            error: "invalid_request",
            errDescription
          })
        });
      } else {
        token = parts[1];
      }
    } else if (options.cookie) {
      if (typeof options.cookie == "string") {
        token = getCookie(ctx, options.cookie);
      } else if (options.cookie.secret) {
        if (options.cookie.prefixOptions) {
          token = await getSignedCookie(
            ctx,
            options.cookie.secret,
            options.cookie.key,
            options.cookie.prefixOptions
          );
        } else {
          token = await getSignedCookie(
            ctx,
            options.cookie.secret,
            options.cookie.key
          );
        }
      } else {
        if (options.cookie.prefixOptions) {
          token = getCookie(
            ctx,
            options.cookie.key,
            options.cookie.prefixOptions
          );
        } else {
          token = getCookie(ctx, options.cookie.key);
        }
      }
    }
    if (!token) {
      const errDescription = "no authorization included in request";
      throw new HTTPException(401, {
        message: errDescription,
        res: unauthorizedResponse({
          ctx,
          error: "invalid_request",
          errDescription
        })
      });
    }
    let payload;
    let cause;
    try {
      payload = await Jwt.verify(token, options.secret, {
        alg: options.alg,
        ...verifyOpts
      });
    } catch (e) {
      cause = e;
    }
    if (!payload) {
      throw new HTTPException(401, {
        message: "Unauthorized",
        res: unauthorizedResponse({
          ctx,
          error: "invalid_token",
          statusText: "Unauthorized",
          errDescription: "token verification failure"
        }),
        cause
      });
    }
    ctx.set("jwtPayload", payload);
    await next();
  };
};
function unauthorizedResponse(opts) {
  return new Response("Unauthorized", {
    status: 401,
    statusText: opts.statusText,
    headers: {
      "WWW-Authenticate": `Bearer realm="${opts.ctx.req.url}",error="${opts.error}",error_description="${opts.errDescription}"`
    }
  });
}
var verifyWithJwks2 = Jwt.verifyWithJwks;
var verify2 = Jwt.verify;
var decode2 = Jwt.decode;
var sign2 = Jwt.sign;

// src/middleware/sentry.ts
import * as Sentry2 from "@sentry/node";

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/factory/index.js
var createMiddleware = (middleware) => middleware;

// src/middleware/sentry.ts
var sentryMiddleware = (requestStore) => {
  return createMiddleware(async (context, next) => {
    try {
      return await Sentry2.withScope(async (scope) => {
        const traceId =
          requestStore.getTraceId() ?? context.req.header("X-Bolt-Trace-Id");
        scope.setTag("http.method", context.req.method);
        scope.setTag("http.url", context.req.url);
        scope.setTag("messageId", requestStore.getMessageId());
        scope.setContext("request", {
          method: context.req.method,
          url: context.req.url,
          headers: (() => {
            const headers = {};
            context.req.raw.headers.forEach((value, key) => {
              headers[key] = value;
            });
            return headers;
          })()
        });
        try {
          const userId =
            requestStore?.getUserId() ||
            requestStore?.parseRequestData(context.req.raw).user?.id;
          if (userId) {
            Sentry2.setUser({
              id: userId,
              ip_address: getConnInfo(context).remote.address || "{{auto}}"
            });
          }
        } catch {}
        return await Sentry2.startSpan(
          {
            op: "http.proxy.server",
            name: `${context.req.method} ${context.req.path}`,
            attributes: {
              "http.url": context.req.url,
              "http.method": context.req.method,
              bolt_trace_id: traceId
            }
          },
          async (span) => {
            try {
              const result = await next();
              span.setStatus({ code: 1, message: "ok" });
              span.setAttributes({
                "http.status_code": context.res.status
              });
              return result;
            } catch (error) {
              span.setStatus({ code: 2, message: "internal_error" });
              Sentry2.captureException(error);
              throw error;
            }
          }
        );
      });
    } finally {
      await Sentry2.flush();
    }
  });
};

// src/routes/anthropic.ts
import * as Sentry3 from "@sentry/node";

// ../../node_modules/.pnpm/zod@3.24.2/node_modules/zod/lib/index.mjs
var util;
(function (util2) {
  util2.assertEqual = (val) => val;
  function assertIs(_arg) {}
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2
      .objectKeys(obj)
      .filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function (e) {
      return obj[e];
    });
  };
  util2.objectKeys =
    typeof Object.keys === "function"
      ? (obj) => Object.keys(obj)
      : (object) => {
          const keys = [];
          for (const key in object) {
            if (Object.prototype.hasOwnProperty.call(object, key)) {
              keys.push(key);
            }
          }
          return keys;
        };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item)) return item;
    }
    return void 0;
  };
  util2.isInteger =
    typeof Number.isInteger === "function"
      ? (val) => Number.isInteger(val)
      : (val) =>
          typeof val === "number" && isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array
      .map((val) => (typeof val === "string" ? `'${val}'` : val))
      .join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function (objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (
        data.then &&
        typeof data.then === "function" &&
        data.catch &&
        typeof data.catch === "function"
      ) {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper =
      _mapper ||
      function (issue) {
        return issue.message;
      };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
        fieldErrors[sub.path[0]].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};
var errorMap = (issue, _ctx) => {
  let message;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message = "Required";
      } else {
        message = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message = `Invalid literal value, expected ${JSON.stringify(
        issue.expected,
        util.jsonStringifyReplacer
      )}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message = `Unrecognized key(s) in object: ${util.joinValues(
        issue.keys,
        ", "
      )}`;
      break;
    case ZodIssueCode.invalid_union:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message = `Invalid discriminator value. Expected ${util.joinValues(
        issue.options
      )}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message = `Invalid enum value. Expected ${util.joinValues(
        issue.options
      )}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message = `${message} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message = `Invalid ${issue.validation}`;
      } else {
        message = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message = `Array must contain ${
          issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`
        } ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${
          issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`
        } ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${
          issue.exact
            ? `exactly equal to `
            : issue.inclusive
            ? `greater than or equal to `
            : `greater than `
        }${issue.minimum}`;
      else if (issue.type === "date")
        message = `Date must be ${
          issue.exact
            ? `exactly equal to `
            : issue.inclusive
            ? `greater than or equal to `
            : `greater than `
        }${new Date(Number(issue.minimum))}`;
      else message = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message = `Array must contain ${
          issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`
        } ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message = `String must contain ${
          issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`
        } ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message = `Number must be ${
          issue.exact
            ? `exactly`
            : issue.inclusive
            ? `less than or equal to`
            : `less than`
        } ${issue.maximum}`;
      else if (issue.type === "bigint")
        message = `BigInt must be ${
          issue.exact
            ? `exactly`
            : issue.inclusive
            ? `less than or equal to`
            : `less than`
        } ${issue.maximum}`;
      else if (issue.type === "date")
        message = `Date must be ${
          issue.exact
            ? `exactly`
            : issue.inclusive
            ? `smaller than or equal to`
            : `smaller than`
        } ${new Date(Number(issue.maximum))}`;
      else message = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message = "Number must be finite";
      break;
    default:
      message = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message };
};
var overrideErrorMap = errorMap;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}
var makeIssue = (params) => {
  const { data, path, errorMaps, issueData } = params;
  const fullPath = [...path, ...(issueData.path || [])];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps
    .filter((m) => !!m)
    .slice()
    .reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === errorMap ? void 0 : errorMap
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid") this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted") this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted") return INVALID;
      if (s.status === "dirty") status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted") return INVALID;
      if (value.status === "aborted") return INVALID;
      if (key.status === "dirty") status.dirty();
      if (value.status === "dirty") status.dirty();
      if (
        key.value !== "__proto__" &&
        (typeof value.value !== "undefined" || pair.alwaysSet)
      ) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f)
    throw new TypeError("Private accessor was defined without a getter");
  if (
    typeof state === "function"
      ? receiver !== state || !f
      : !state.has(receiver)
  )
    throw new TypeError(
      "Cannot read private member from an object whose class did not declare it"
    );
  return kind === "m"
    ? f
    : kind === "a"
    ? f.call(receiver)
    : f
    ? f.value
    : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f)
    throw new TypeError("Private accessor was defined without a setter");
  if (
    typeof state === "function"
      ? receiver !== state || !f
      : !state.has(receiver)
  )
    throw new TypeError(
      "Cannot write private member to an object whose class did not declare it"
    );
  return (
    kind === "a"
      ? f.call(receiver, value)
      : f
      ? (f.value = value)
      : state.set(receiver, value),
    value
  );
}
var errorUtil;
(function (errorUtil2) {
  errorUtil2.errToObj = (message) =>
    typeof message === "string" ? { message } : message || {};
  errorUtil2.toString = (message) =>
    typeof message === "string"
      ? message
      : message === null || message === void 0
      ? void 0
      : message.message;
})(errorUtil || (errorUtil = {}));
var _ZodEnum_cache;
var _ZodNativeEnum_cache;
var ParseInputLazyPath = class {
  constructor(parent, value, path, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (this._key instanceof Array) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error) return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params) return {};
  const {
    errorMap: errorMap2,
    invalid_type_error,
    required_error,
    description: description4
  } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(
      `Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`
    );
  }
  if (errorMap2) return { errorMap: errorMap2, description: description4 };
  const customMap = (iss, ctx) => {
    var _a, _b;
    const { message } = params;
    if (iss.code === "invalid_enum_value") {
      return {
        message:
          message !== null && message !== void 0 ? message : ctx.defaultError
      };
    }
    if (typeof ctx.data === "undefined") {
      return {
        message:
          (_a =
            message !== null && message !== void 0
              ? message
              : required_error) !== null && _a !== void 0
            ? _a
            : ctx.defaultError
      };
    }
    if (iss.code !== "invalid_type") return { message: ctx.defaultError };
    return {
      message:
        (_b =
          message !== null && message !== void 0
            ? message
            : invalid_type_error) !== null && _b !== void 0
          ? _b
          : ctx.defaultError
    };
  };
  return { errorMap: customMap, description: description4 };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return (
      ctx || {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    );
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success) return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    var _a;
    const ctx = {
      common: {
        issues: [],
        async:
          (_a =
            params === null || params === void 0 ? void 0 : params.async) !==
            null && _a !== void 0
            ? _a
            : false,
        contextualErrorMap:
          params === null || params === void 0 ? void 0 : params.errorMap
      },
      path: (params === null || params === void 0 ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    var _a, _b;
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result)
          ? {
              value: result.value
            }
          : {
              issues: ctx.common.issues
            };
      } catch (err) {
        if (
          (_b =
            (_a = err === null || err === void 0 ? void 0 : err.message) ===
              null || _a === void 0
              ? void 0
              : _a.toLowerCase()) === null || _b === void 0
            ? void 0
            : _b.includes("encountered")
        ) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) =>
      isValid(result)
        ? {
            value: result.value
          }
        : {
            issues: ctx.common.issues
          }
    );
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success) return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap:
          params === null || params === void 0 ? void 0 : params.errorMap,
        async: true
      },
      path: (params === null || params === void 0 ? void 0 : params.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult)
      ? maybeAsyncResult
      : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message) {
    const getIssueProperties = (val) => {
      if (typeof message === "string" || typeof message === "undefined") {
        return { message };
      } else if (typeof message === "function") {
        return message(val);
      } else {
        return message;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () =>
        ctx.addIssue({
          code: ZodIssueCode.custom,
          ...getIssueProperties(val)
        });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(
          typeof refinementData === "function"
            ? refinementData(val, ctx)
            : refinementData
        );
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description4) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description: description4
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex =
  /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex =
  /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex =
  /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex =
  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex =
  /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex =
  /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex =
  /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex =
  /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex =
  /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let regex = `([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d`;
  if (args.precision) {
    regex = `${regex}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    regex = `${regex}(\\.\\d+)?`;
  }
  return regex;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset) opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version) {
  if ((version === "v4" || !version) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt2, alg) {
  if (!jwtRegex.test(jwt2)) return false;
  try {
    const [header] = jwt2.split(".");
    const base64 = header
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(header.length + ((4 - (header.length % 4)) % 4), "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null) return false;
    if (!decoded.typ || !decoded.alg) return false;
    if (alg && decoded.alg !== alg) return false;
    return true;
  } catch (_a) {
    return false;
  }
}
function isValidCidr(ip, version) {
  if ((version === "v4" || !version) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version === "v6" || !version) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch (_a) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message) });
  }
  url(message) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message) });
  }
  emoji(message) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message) });
  }
  uuid(message) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message) });
  }
  nanoid(message) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message) });
  }
  cuid(message) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message) });
  }
  cuid2(message) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message) });
  }
  ulid(message) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message) });
  }
  base64(message) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message) });
  }
  base64url(message) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    var _a, _b;
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision:
        typeof (options === null || options === void 0
          ? void 0
          : options.precision) === "undefined"
          ? null
          : options === null || options === void 0
          ? void 0
          : options.precision,
      offset:
        (_a =
          options === null || options === void 0 ? void 0 : options.offset) !==
          null && _a !== void 0
          ? _a
          : false,
      local:
        (_b =
          options === null || options === void 0 ? void 0 : options.local) !==
          null && _b !== void 0
          ? _b
          : false,
      ...errorUtil.errToObj(
        options === null || options === void 0 ? void 0 : options.message
      )
    });
  }
  date(message) {
    return this._addCheck({ kind: "date", message });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision:
        typeof (options === null || options === void 0
          ? void 0
          : options.precision) === "undefined"
          ? null
          : options === null || options === void 0
          ? void 0
          : options.precision,
      ...errorUtil.errToObj(
        options === null || options === void 0 ? void 0 : options.message
      )
    });
  }
  duration(message) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message) });
  }
  regex(regex, message) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position:
        options === null || options === void 0 ? void 0 : options.position,
      ...errorUtil.errToObj(
        options === null || options === void 0 ? void 0 : options.message
      )
    });
  }
  startsWith(value, message) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  endsWith(value, message) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message)
    });
  }
  min(minLength, message) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message)
    });
  }
  max(maxLength, message) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message)
    });
  }
  length(len, message) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message) {
    return this.min(1, errorUtil.errToObj(message));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  var _a;
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce:
      (_a = params === null || params === void 0 ? void 0 : params.coerce) !==
        null && _a !== void 0
        ? _a
        : false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = parseInt(step.toFixed(decCount).replace(".", ""));
  return (valInt % stepInt) / Math.pow(10, decCount);
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive
          ? input.data < check.value
          : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive
          ? input.data > check.value
          : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message)
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  finite(message) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message)
    });
  }
  safe(message) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find(
      (ch) =>
        ch.kind === "int" ||
        (ch.kind === "multipleOf" && util.isInteger(ch.value))
    );
  }
  get isFinite() {
    let max = null,
      min = null;
    for (const ch of this._def.checks) {
      if (
        ch.kind === "finite" ||
        ch.kind === "int" ||
        ch.kind === "multipleOf"
      ) {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce:
      (params === null || params === void 0 ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch (_a) {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive
          ? input.data < check.value
          : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive
          ? input.data > check.value
          : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message) {
    return this.setLimit("min", value, true, errorUtil.toString(message));
  }
  gt(value, message) {
    return this.setLimit("min", value, false, errorUtil.toString(message));
  }
  lte(value, message) {
    return this.setLimit("max", value, true, errorUtil.toString(message));
  }
  lt(value, message) {
    return this.setLimit("max", value, false, errorUtil.toString(message));
  }
  setLimit(kind, value, inclusive, message) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  negative(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message)
    });
  }
  nonpositive(message) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  nonnegative(message) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message)
    });
  }
  multipleOf(value, message) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  var _a;
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce:
      (_a = params === null || params === void 0 ? void 0 : params.coerce) !==
        null && _a !== void 0
        ? _a
        : false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce:
      (params === null || params === void 0 ? void 0 : params.coerce) || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  max(maxDate, message) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min) min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max) max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce:
      (params === null || params === void 0 ? void 0 : params.coerce) || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all(
        [...ctx.data].map((item, i) => {
          return def.type._parseAsync(
            new ParseInputLazyPath(ctx, item, ctx.path, i)
          );
        })
      ).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(
        new ParseInputLazyPath(ctx, item, ctx.path, i)
      );
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message) }
    });
  }
  max(maxLength, message) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message) }
    });
  }
  length(len, message) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message) }
    });
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    return (this._cached = { shape, keys });
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (
      !(
        this._def.catchall instanceof ZodNever &&
        this._def.unknownKeys === "strip"
      )
    ) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(
          new ParseInputLazyPath(ctx, value, ctx.path, key)
        ),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip");
      else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve()
        .then(async () => {
          const syncPairs = [];
          for (const pair of pairs) {
            const key = await pair.key;
            const value = await pair.value;
            syncPairs.push({
              key,
              value,
              alwaysSet: pair.alwaysSet
            });
          }
          return syncPairs;
        })
        .then((syncPairs) => {
          return ParseStatus.mergeObjectSync(status, syncPairs);
        });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...(message !== void 0
        ? {
            errorMap: (issue, ctx) => {
              var _a, _b, _c, _d;
              const defaultError =
                (_c =
                  (_b = (_a = this._def).errorMap) === null || _b === void 0
                    ? void 0
                    : _b.call(_a, issue, ctx).message) !== null && _c !== void 0
                  ? _c
                  : ctx.defaultError;
              if (issue.code === "unrecognized_keys")
                return {
                  message:
                    (_d = errorUtil.errToObj(message).message) !== null &&
                    _d !== void 0
                      ? _d
                      : defaultError
                };
              return {
                message: defaultError
              };
            }
          }
        : {})
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    util.objectKeys(mask).forEach((key) => {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    util.objectKeys(this.shape).forEach((key) => {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    util.objectKeys(this.shape).forEach((key) => {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    util.objectKeys(this.shape).forEach((key) => {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    });
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map(
        (result) => new ZodError(result.ctx.common.issues)
      );
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(
        options.map(async (option) => {
          const childCtx = {
            ...ctx,
            common: {
              ...ctx.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await option._parseAsync({
              data: ctx.data,
              path: ctx.path,
              parent: childCtx
            }),
            ctx: childCtx
          };
        })
      ).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(
          `A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`
        );
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(
            `Discriminator property ${String(
              discriminator
            )} has duplicate value ${String(value)}`
          );
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util
      .objectKeys(a)
      .filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (
    aType === ZodParsedType.date &&
    bType === ZodParsedType.date &&
    +a === +b
  ) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(
        this._def.left._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      );
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data]
      .map((item, itemIndex) => {
        const schema = this._def.items[itemIndex] || this._def.rest;
        if (!schema) return null;
        return schema._parse(
          new ParseInputLazyPath(ctx, item, ctx.path, itemIndex)
        );
      })
      .filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(
          new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)
        ),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(
          new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])
        ),
        value: valueType._parse(
          new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"])
        )
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted") return INVALID;
        if (element.status === "dirty") status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) =>
      valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i))
    );
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message) }
    });
  }
  max(maxSize, message) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message) }
    });
  }
  size(size, message) {
    return this.min(size, message).max(size, message);
  }
  nonempty(message) {
    return this.min(1, message);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [
          ctx.common.contextualErrorMap,
          ctx.schemaErrorMap,
          getErrorMap(),
          errorMap
        ].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [
          ctx.common.contextualErrorMap,
          ctx.schemaErrorMap,
          getErrorMap(),
          errorMap
        ].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function (...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args
          .parseAsync(args, params)
          .catch((e) => {
            error.addIssue(makeArgsIssue(args, e));
            throw error;
          });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type
          .parseAsync(result, params)
          .catch((e) => {
            error.addIssue(makeReturnsIssue(result, e));
            throw error;
          });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function (...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  constructor() {
    super(...arguments);
    _ZodEnum_cache.set(this, void 0);
  }
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!__classPrivateFieldGet(this, _ZodEnum_cache, "f")) {
      __classPrivateFieldSet(
        this,
        _ZodEnum_cache,
        new Set(this._def.values),
        "f"
      );
    }
    if (!__classPrivateFieldGet(this, _ZodEnum_cache, "f").has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(
      this.options.filter((opt) => !values.includes(opt)),
      {
        ...this._def,
        ...newDef
      }
    );
  }
};
_ZodEnum_cache = /* @__PURE__ */ new WeakMap();
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  constructor() {
    super(...arguments);
    _ZodNativeEnum_cache.set(this, void 0);
  }
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (
      ctx.parsedType !== ZodParsedType.string &&
      ctx.parsedType !== ZodParsedType.number
    ) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!__classPrivateFieldGet(this, _ZodNativeEnum_cache, "f")) {
      __classPrivateFieldSet(
        this,
        _ZodNativeEnum_cache,
        new Set(util.getValidEnumValues(this._def.values)),
        "f"
      );
    }
    if (
      !__classPrivateFieldGet(this, _ZodNativeEnum_cache, "f").has(input.data)
    ) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
_ZodNativeEnum_cache = /* @__PURE__ */ new WeakMap();
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (
      ctx.parsedType !== ZodParsedType.promise &&
      ctx.common.async === false
    ) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified =
      ctx.parsedType === ZodParsedType.promise
        ? ctx.data
        : Promise.resolve(ctx.data);
    return OK(
      promisified.then((data) => {
        return this._def.type.parseAsync(data, {
          path: ctx.path,
          errorMap: ctx.common.contextualErrorMap
        });
      })
    );
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects
      ? this._def.schema.sourceType()
      : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted") return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted") return INVALID;
          if (result.status === "dirty") return DIRTY(result.value);
          if (status.value === "dirty") return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted") return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted") return INVALID;
        if (result.status === "dirty") return DIRTY(result.value);
        if (status.value === "dirty") return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error(
            "Async refinement encountered during synchronous parse operation. Use .parseAsync instead."
          );
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted") return INVALID;
        if (inner.status === "dirty") status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema
          ._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx })
          .then((inner) => {
            if (inner.status === "aborted") return INVALID;
            if (inner.status === "dirty") status.dirty();
            return executeRefinement(inner.value).then(() => {
              return { status: status.value, value: inner.value };
            });
          });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base)) return base;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(
            `Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`
          );
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema
          ._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx })
          .then((base) => {
            if (!isValid(base)) return base;
            return Promise.resolve(effect.transform(base.value, checkCtx)).then(
              (result) => ({ status: status.value, value: result })
            );
          });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue:
      typeof params.default === "function"
        ? params.default
        : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value:
            result2.status === "valid"
              ? result2.value
              : this._def.catchValue({
                  get error() {
                    return new ZodError(newCtx.common.issues);
                  },
                  input: newCtx.data
                })
        };
      });
    } else {
      return {
        status: "valid",
        value:
          result.status === "valid"
            ? result.value
            : this._def.catchValue({
                get error() {
                  return new ZodError(newCtx.common.issues);
                },
                input: newCtx.data
              })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue:
      typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted") return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted") return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result)
      ? result.then((data) => freeze(data))
      : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p =
    typeof params === "function"
      ? params(data)
      : typeof params === "string"
      ? { message: params }
      : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      var _a, _b;
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          var _a2, _b2;
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal =
              (_b2 =
                (_a2 = params.fatal) !== null && _a2 !== void 0
                  ? _a2
                  : fatal) !== null && _b2 !== void 0
                ? _b2
                : true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal =
          (_b = (_a = params.fatal) !== null && _a !== void 0 ? _a : fatal) !==
            null && _b !== void 0
            ? _b
            : true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function (ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (
  cls,
  params = {
    message: `Input not instance of ${cls.name}`
  }
) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: (arg) => ZodString.create({ ...arg, coerce: true }),
  number: (arg) => ZodNumber.create({ ...arg, coerce: true }),
  boolean: (arg) =>
    ZodBoolean.create({
      ...arg,
      coerce: true
    }),
  bigint: (arg) => ZodBigInt.create({ ...arg, coerce: true }),
  date: (arg) => ZodDate.create({ ...arg, coerce: true })
};
var NEVER = INVALID;
var z = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  defaultErrorMap: errorMap,
  setErrorMap,
  getErrorMap,
  makeIssue,
  EMPTY_PATH,
  addIssueToContext,
  ParseStatus,
  INVALID,
  DIRTY,
  OK,
  isAborted,
  isDirty,
  isValid,
  isAsync,
  get util() {
    return util;
  },
  get objectUtil() {
    return objectUtil;
  },
  ZodParsedType,
  getParsedType,
  ZodType,
  datetimeRegex,
  ZodString,
  ZodNumber,
  ZodBigInt,
  ZodBoolean,
  ZodDate,
  ZodSymbol,
  ZodUndefined,
  ZodNull,
  ZodAny,
  ZodUnknown,
  ZodNever,
  ZodVoid,
  ZodArray,
  ZodObject,
  ZodUnion,
  ZodDiscriminatedUnion,
  ZodIntersection,
  ZodTuple,
  ZodRecord,
  ZodMap,
  ZodSet,
  ZodFunction,
  ZodLazy,
  ZodLiteral,
  ZodEnum,
  ZodNativeEnum,
  ZodPromise,
  ZodEffects,
  ZodTransformer: ZodEffects,
  ZodOptional,
  ZodNullable,
  ZodDefault,
  ZodCatch,
  ZodNaN,
  BRAND,
  ZodBranded,
  ZodPipeline,
  ZodReadonly,
  custom,
  Schema: ZodType,
  ZodSchema: ZodType,
  late,
  get ZodFirstPartyTypeKind() {
    return ZodFirstPartyTypeKind;
  },
  coerce,
  any: anyType,
  array: arrayType,
  bigint: bigIntType,
  boolean: booleanType,
  date: dateType,
  discriminatedUnion: discriminatedUnionType,
  effect: effectsType,
  enum: enumType,
  function: functionType,
  instanceof: instanceOfType,
  intersection: intersectionType,
  lazy: lazyType,
  literal: literalType,
  map: mapType,
  nan: nanType,
  nativeEnum: nativeEnumType,
  never: neverType,
  null: nullType,
  nullable: nullableType,
  number: numberType,
  object: objectType,
  oboolean,
  onumber,
  optional: optionalType,
  ostring,
  pipeline: pipelineType,
  preprocess: preprocessType,
  promise: promiseType,
  record: recordType,
  set: setType,
  strictObject: strictObjectType,
  string: stringType,
  symbol: symbolType,
  transformer: effectsType,
  tuple: tupleType,
  undefined: undefinedType,
  union: unionType,
  unknown: unknownType,
  void: voidType,
  NEVER,
  ZodIssueCode,
  quotelessJson,
  ZodError
});

// src/routes/anthropic/types.ts
var TOOLS_INPUT_SCHEMAS = {
  TodoWrite: z.object({
    todos: z.array(
      z.object({
        content: z.string(),
        status: z.enum(["completed", "pending", "in_progress"]),
        activeForm: z.string()
      })
    )
  }),
  Bash: z.object({
    command: z.string()
  }),
  Read: z.object({
    file_path: z.string()
  }),
  Glob: z.object({
    pattern: z.string(),
    path: z.string().optional()
  }),
  Grep: z.object({
    pattern: z.string(),
    path: z.string().optional()
  }),
  Edit: z.object({
    file_path: z.string(),
    old_string: z.string(),
    new_string: z.string()
  }),
  MultiEdit: z.object({
    file_path: z.string(),
    edits: z.array(
      z.object({
        old_string: z.string(),
        new_string: z.string(),
        replace_all: z.boolean().optional()
      })
    )
  }),
  Write: z.object({
    file_path: z.string(),
    content: z.string()
  }),
  WebFetch: z.object({
    url: z.string(),
    prompt: z.string()
  }),
  WebSearch: z.object({
    query: z.string()
  })
};

// src/routes/anthropic/request-transformer.ts
function createRequestTransformer(body) {
  const parsedBody = anthropicRequestSchema.parse(body);
  const modifiedBody = structuredClone(body);
  return {
    hasTools: !!parsedBody.tools,
    firstSystemMessage: parsedBody.system[0]?.text,
    toJSON() {
      return modifiedBody;
    },
    firstUserMessage() {
      const userMessage = messageSchema.parse(parsedBody.messages[0]);
      if (userMessage.role !== "user") {
        throw new Error("First message is not a user message");
      }
      return createUserMessageTransformer(modifiedBody.messages[0]);
    },
    findLastInteraction(match) {
      switch (match.tool) {
        case "TodoWrite": {
          return createTodoWriteInteractionTransformer(match, modifiedBody);
        }
        case "Bash": {
          return createBashInteractionTransformer(match, modifiedBody);
        }
        case "Read": {
          return createReadInteractionTransformer(match, modifiedBody);
        }
        case "Glob": {
          return createGlobInteractionTransformer(match, modifiedBody);
        }
        case "Grep": {
          return createGrepInteractionTransformer(match, modifiedBody);
        }
        case "Edit": {
          return createEditInteractionTransformer(match, modifiedBody);
        }
        case "MultiEdit": {
          return createMultiEditInteractionTransformer(match, modifiedBody);
        }
        case "Write": {
          return createWriteInteractionTransformer(match, modifiedBody);
        }
        case "WebFetch": {
          return createWebFetchInteractionTransformer(match, modifiedBody);
        }
        case "WebSearch": {
          return createWebSearchInteractionTransformer(match, modifiedBody);
        }
        default: {
          return void 0;
        }
      }
    },
    getTodos() {
      const todosInteraction = this.findLastInteraction({ tool: "TodoWrite" });
      if (!todosInteraction) {
        return [];
      }
      return todosInteraction.assistantMessage.getInputs().todos;
    },
    getToolDefinition(name) {
      const typedBody = modifiedBody;
      const toolIndex = typedBody.tools?.findIndex(
        (tool2) => tool2.name === name
      );
      if (toolIndex === void 0 || toolIndex === -1) {
        return void 0;
      }
      const tool = typedBody.tools[toolIndex];
      return createToolTransformer(typedBody, tool);
    }
  };
}
function createToolTransformer(body, tool) {
  return {
    description: tool.description,
    input_schema: tool.input_schema,
    dropTool: () => {
      body.tools = body.tools?.filter(({ name }) => name !== tool.name);
    },
    replaceDescription: (newDescription) => {
      tool.description = newDescription;
    }
  };
}
function createUserMessageTransformer(message) {
  return {
    appendContent: (content) => {
      if (typeof message.content === "string") {
        message.content = message.content + content;
      } else {
        message.content.push({ type: "text", text: content });
      }
    },
    updateContent: (updater) => {
      if (typeof message.content === "string") {
        message.content = updater(message.content);
      } else {
        for (let i = 0; i < message.content.length; i++) {
          const content = message.content[i];
          if (content.type === "text") {
            content.text = updater(content.text);
            if (content.text.trim() === "") {
              message.content.splice(i, 1);
            }
          } else if (content.type === "tool_result") {
            if (typeof content.content === "string") {
              content.content = updater(content.content);
            } else {
              for (let j = 0; j < content.content.length; j++) {
                content.content[j].text = updater(content.content[j].text);
                if (content.content[j].text.trim() === "") {
                  content.content.splice(j, 1);
                }
              }
            }
          }
        }
      }
    }
  };
}
function createAssistantMessageTransformer(tool, message, toolCall) {
  return {
    getInputs: () => {
      return toolCall.input;
    }
  };
}
function createTodoWriteInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body);
}
function createBashInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.command ? match.command.test(parsedInput.data.command) : true;
  });
}
function createReadInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.file_path
      ? match.file_path.test(parsedInput.data.file_path)
      : true;
  });
}
function createGlobInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    if (match.path && !match.path.test(parsedInput.data.path ?? "")) {
      return false;
    }
    return match.pattern ? match.pattern.test(parsedInput.data.pattern) : true;
  });
}
function createGrepInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    if (match.path && !match.path.test(parsedInput.data.path ?? "")) {
      return false;
    }
    return match.pattern ? match.pattern.test(parsedInput.data.pattern) : true;
  });
}
function createEditInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.file_path
      ? match.file_path.test(parsedInput.data.file_path)
      : true;
  });
}
function createMultiEditInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.file_path
      ? match.file_path.test(parsedInput.data.file_path)
      : true;
  });
}
function createWriteInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.file_path
      ? match.file_path.test(parsedInput.data.file_path)
      : true;
  });
}
function createWebFetchInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.url ? match.url.test(parsedInput.data.url) : true;
  });
}
function createWebSearchInteractionTransformer(match, body) {
  return createInteractionTransformer(match, body, (toolCall) => {
    const parsedInput = TOOLS_INPUT_SCHEMAS[match.tool].safeParse(
      toolCall.input
    );
    if (!parsedInput.success) {
      return false;
    }
    return match.query ? match.query.test(parsedInput.data.query) : true;
  });
}
function createInteractionTransformer(match, body, predicate = () => true) {
  const messages = body.messages;
  const lastToolCall = findLastToolCall(messages, match.tool, predicate);
  if (!lastToolCall) {
    return void 0;
  }
  const lastTodoWriteAssistantMessage = messages[lastToolCall.index];
  const userMessage = messages[lastToolCall.index + 1];
  const toolCall =
    lastTodoWriteAssistantMessage.content[lastToolCall.toolCallIndex];
  if (!userMessage) {
    return void 0;
  }
  return {
    dropInteraction: () => {
      body.messages.splice(lastToolCall.index, 2);
    },
    userMessage: createUserMessageTransformer(userMessage),
    assistantMessage: createAssistantMessageTransformer(
      match.tool,
      lastTodoWriteAssistantMessage,
      toolCall
    )
  };
}
function findLastToolCall(messages, toolName, toolPredicate) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const typedMessage = messageSchema.parse(messages[i]);
    if (
      typedMessage.role !== "assistant" ||
      !Array.isArray(typedMessage.content)
    ) {
      continue;
    }
    const toolCallIndex = typedMessage.content.findIndex(
      (content) => content.type === "tool_use" && content.name === toolName
    );
    if (toolCallIndex !== -1) {
      const toolCall = messages[i].content[toolCallIndex];
      if (!toolPredicate(toolCall)) {
        continue;
      }
      return { index: i, toolCallIndex };
    }
  }
  return void 0;
}
var toolSchema = z.object({
  name: z.string(),
  description: z.string(),
  input_schema: z.object({
    type: z.literal("object"),
    properties: z.record(z.string(), z.any())
  })
});
var basicContentSchema = z.union([
  z.string(),
  z.array(
    z.object({
      type: z.literal("text"),
      text: z.string()
    })
  )
]);
var toolCallSchema = z.object({
  type: z.literal("tool_use"),
  name: z.string(),
  input: z.object({})
});
var assistantContentSchema = z.union([
  z.string(),
  z.array(
    z.union([
      z.object({
        type: z.literal("text"),
        text: z.string()
      }),
      toolCallSchema
    ])
  )
]);
var userContentSchema = z.union([
  z.string(),
  z.array(
    z.union([
      z.object({
        type: z.literal("image")
      }),
      z.object({
        type: z.literal("text"),
        text: z.string()
      }),
      z.object({
        type: z.literal("tool_result"),
        content: basicContentSchema
      })
    ])
  )
]);
var userMessageSchema = z.object({
  role: z.literal("user"),
  content: userContentSchema
});
var assistantMessageSchema = z.object({
  role: z.literal("assistant"),
  content: assistantContentSchema
});
var messageSchema = z.union([userMessageSchema, assistantMessageSchema]);
var anthropicRequestSchema = z.object({
  // we parse each message lazily to avoid parsing the entire body
  messages: z.array(z.any()),
  system: z.array(
    z.object({
      type: z.literal("text"),
      text: z.string()
    })
  ),
  tools: z.array(toolSchema).optional()
});

// src/routes/anthropic/tool-descriptions/bash.ts
var description = `
Executes a given bash command in a persistent shell session with optional timeout, ensuring proper handling and security measures.

Before executing the command, please follow these steps:

1. Directory Verification:
  - If the command will create new directories or files, first use \`ls\` to verify the parent directory exists and is the correct location
  - For example, before running "mkdir foo/bar", first use \`ls foo\` to check that "foo" exists and is the intended parent directory

2. Command Execution:
  - Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")
  - Examples of proper quoting:
    - cd "/Users/name/My Documents" (correct)
    - cd /Users/name/My Documents (incorrect - will fail)
    - node "/path/with spaces/script.js" (correct)
    - node /path/with spaces/script.js (incorrect - will fail)
  - After ensuring proper quoting, execute the command
  - Capture the output of the command

Usage notes:
  - The command argument is required
  - You can specify an optional timeout in milliseconds (up to 600000ms / 10 minutes). If not specified, commands will timeout after 120000ms (2 minutes)
  - It is very helpful if you write a clear, concise description of what this command does in 5-10 words
  - If the output exceeds 30000 characters, output will be truncated before being returned to you
  - VERY IMPORTANT: You MUST NEVER start the project's dev server, e.g., \`npm run dev\` or \`npm run start\`. This is done automatically for you.
  - VERY IMPORTANT: Avoid using search commands like \`find\` and \`grep\`. Instead use the "Grep" or "Glob" tool to search. NEVER use commands like \`cat\`, \`head\`, and \`tail\`, instead use the "Read" tool to read files.
  - If you _still_ need to run \`grep\`, STOP. ALWAYS USE ripgrep at \`rg\` first, which is always available.
  - When issuing multiple commands, use the ';' or '&&' operator to separate them. DO NOT use newlines (newlines are ok in quoted strings)
  - ALWAYS maintain your current working directory throughout the session by using absolute paths and avoiding usage of \`cd\`. You may use \`cd\` if the User explicitly requests it.
    <good-example>
    vitest /foo/bar/tests
    </good-example>
    <bad-example>
    cd /foo/bar && vitest tests
    </bad-example>
  - NEVER use the "Bash" tool to modify files

# Committing changes with git

When the user asks you to create a new git commit, let them know that this is done automatically for them.

Important notes:
- NEVER update the git config
- DO NOT push to the remote repository
- IMPORTANT: Never use git commands
`.trim();

// src/routes/anthropic/tool-descriptions/read.ts
var description2 = `
Reads a file from the local filesystem. You can access any file directly by using this tool.
Assume this tool is able to read all files on the machine. If the User provides a path to a file assume that path is valid. It is okay to read a file that does not exist; an error will be returned.

Usage:
- The file_path parameter must be an absolute path, not a relative path
- By default, it reads up to 2000 lines starting from the beginning of the file
- You can optionally specify a line offset and limit (especially handy for long files), but it's recommended to read the whole file by not providing these parameters
- Any lines longer than 2000 characters will be truncated
- Results are returned using cat -n format, with line numbers starting at 1
- This tool allows Claude Code to read images (eg PNG, JPG, etc). When reading an image file the contents are presented visually as Claude Code is a multimodal LLM.
- This tool can read PDF files (.pdf). PDFs are processed page by page, extracting both text and visual content for analysis.
- This tool can read Jupyter notebooks (.ipynb files) and returns all cells with their outputs, combining code, text, and visualizations.
- This tool can only read files, not directories. To read a directory, use an ls command via the Bash tool.
- You have the capability to call multiple tools in a single response. It is always better to speculatively read multiple files as a batch that are potentially useful.
- You will regularly be asked to read screenshots. If the user provides a path to a screenshot ALWAYS use this tool to view the file at the path. This tool will work with all temporary file paths like /var/folders/123/abc/T/TemporaryItems/NSIRD_screencaptureui_ZfB1tD/Screenshot.png
- If you read a file that exists but has empty contents you will receive a system reminder warning in place of file contents.
`.trim();

// src/routes/anthropic/tool-descriptions/web-search.ts
var description3 = `
- Allows Claude to search the web and use the results to inform responses
- Provides up-to-date information for current events and recent data
- Returns search result information formatted as search result blocks
- Use this tool for accessing information beyond Claude's knowledge cutoff
- Searches are performed automatically within a single API call

Usage notes:
  - Domain filtering is supported to include or block specific websites
  - Web search is only available in the US
  - Account for "Today's date" in <env>. For example, if <env> says "Today's date: 2025-07-01", and the user wants the latest docs, do not use 2024 in the search query. Use 2025.
`.trim();

// src/routes/anthropic/prepare-body.ts
var INJECTED_SYSTEM_MESSAGE = `You are Claude Code, Anthropic's official CLI for Claude.`;
var updatedToolDescriptions = {
  Bash: description,
  Read: description2,
  WebSearch: description3
};
function prepareBody(
  body,
  model,
  promptMode = "build",
  additionalDiscardedTools = []
) {
  const discardedTools = [
    .../* @__PURE__ */ new Set([
      "KillShell",
      "NotebookEdit",
      "BashOutput",
      "SlashCommand",
      "Task",
      ...additionalDiscardedTools
    ])
  ];
  if (promptMode === "plan") {
    discardedTools.push(
      "ExitPlanMode",
      "Edit",
      "Write",
      "MultiEdit",
      "TodoWrite"
    );
  }
  try {
    const requestTransformer = createRequestTransformer(body);
    const { hasTools, firstSystemMessage } = requestTransformer;
    const metadata = { model };
    if (
      model.includes("haiku") ||
      firstSystemMessage !== INJECTED_SYSTEM_MESSAGE ||
      !hasTools
    ) {
      console.info(
        "[PROXY->prepareBody]: This is not the main request, skipping",
        {
          model,
          hasTools,
          firstSystemMessage
        }
      );
      return { newBody: body, metadata };
    }
    for (const tool of discardedTools) {
      requestTransformer.getToolDefinition(tool)?.dropTool();
    }
    const bashTool = requestTransformer.getToolDefinition("Bash");
    if (bashTool) {
      delete bashTool.input_schema.properties.run_in_background;
    }
    for (const toolName in updatedToolDescriptions) {
      if (discardedTools.includes(toolName)) {
        continue;
      }
      const tool = requestTransformer.getToolDefinition(toolName);
      if (tool) {
        tool.replaceDescription(updatedToolDescriptions[toolName]);
      } else {
        console.warn("Tool not found", toolName);
      }
    }
    requestTransformer.firstUserMessage().updateContent((content) => {
      return content.replace(
        "ALWAYS prefer editing an existing file to creating a new one.",
        ""
      );
    });
    return {
      newBody: requestTransformer.toJSON(),
      metadata
    };
  } catch (error) {
    console.error("Failed to modify the request body", error);
    return { newBody: body };
  }
}

// src/utils/constants.ts
var ANTHROPIC_BASE_URL = "https://api.anthropic.com";
var DEFAULT_CLAUDE_CODE_MODEL = "claude-sonnet-4-5-20250929";
var ERROR_MAGIC_STRING = "62d8044237154edda0865ea01f2c7faa";
var TOKEN_OVERFLOW_BUFFER_FREE =
  Number(process.env.BOLT_TOKEN_OVERFLOW_BUFFER_FREE) || 0;
var TOKEN_OVERFLOW_BUFFER_PAID =
  Number(process.env.BOLT_TOKEN_OVERFLOW_BUFFER_PAID) || 0;
var internalIpallowList = ["::ffff:127.0.0.1"];
if (process.env.NODE_ENV !== "production") {
  internalIpallowList.push("127.0.0.1", "::1");
}

// src/utils/message-parser.ts
var EVENT_START = "event: ";
var DATA_START = "data: ";
var DECODER = new TextDecoder();
var MessageParser = class extends TransformStream {
  #parser;
  #listeners = [];
  constructor() {
    super({
      transform: (chunk, controller) => {
        this.#parser.next(DECODER.decode(chunk));
        controller.enqueue(chunk);
      }
    });
    this.#parser = this.#parseMessage();
    this.#parser.next();
  }
  onEvent(callback) {
    this.#listeners.push(callback);
  }
  *#parseMessage() {
    let buffer = "";
    while (true) {
      let data;
      ({ buffer } = yield* parseAttribute(buffer, EVENT_START, "eventName"));
      ({ data, buffer } = yield* parseAttribute(buffer, DATA_START, "data"));
      for (const listener of this.#listeners) {
        listener(JSON.parse(data));
      }
    }
  }
};
function* parseAttribute(buffer, attribute, property) {
  while (true) {
    const eventTypeIndex = buffer.indexOf(attribute);
    if (eventTypeIndex == -1) {
      buffer += yield;
      continue;
    }
    const eventNameIndex = buffer.indexOf(
      "\n",
      eventTypeIndex + attribute.length
    );
    if (eventNameIndex === -1) {
      buffer += yield;
      continue;
    }
    return {
      [property]: buffer.slice(
        eventTypeIndex + attribute.length,
        eventNameIndex
      ),
      buffer: buffer.slice(eventNameIndex + 1)
    };
  }
}

// src/utils/usage-tracker.ts
import crypto3 from "node:crypto";
function setupUsageTracking(parser, onUsage, context, metadata) {
  let messageActions = [];
  let usageEvent;
  parser.onEvent((event) => {
    if (event.type === "message_start") {
      usageEvent = {
        id: event.message.id,
        messageActions,
        usage: {
          input_tokens: event.message.usage.input_tokens,
          output_tokens: event.message.usage.output_tokens,
          cache_creation_input_tokens:
            event.message.usage.cache_creation_input_tokens,
          cache_read_input_tokens: event.message.usage.cache_read_input_tokens
        }
      };
    }
    if (event.type === "content_block_start") {
      const block = event.content_block;
      if (block.type === "tool_use") {
        messageActions.push({
          type: "tool_use",
          id: block.id,
          name: block.name
        });
      } else if (block.type === "text") {
        messageActions.push({ type: "text", length: 0 });
      } else if (block.type === "thinking") {
        messageActions.push({ type: "thinking", length: 0 });
      }
    }
    if (event.type === "content_block_delta") {
      const text = event.delta.text;
      if (text && event.index < messageActions.length) {
        const action = messageActions[event.index];
        if (action && (action.type === "text" || action.type === "thinking")) {
          action.length += text.length;
        }
      }
    }
    if (event.type === "message_delta") {
      if (!usageEvent) {
        usageEvent = {
          id: crypto3.randomUUID(),
          messageActions,
          usage: {
            input_tokens: 0,
            output_tokens: 0,
            cache_creation_input_tokens: 0,
            cache_read_input_tokens: 0
          }
        };
      }
      if (event.usage.input_tokens !== void 0) {
        usageEvent.usage.input_tokens = event.usage.input_tokens;
      }
      if (event.usage.output_tokens !== void 0) {
        usageEvent.usage.output_tokens = event.usage.output_tokens;
      }
      if (event.usage.cache_creation_input_tokens !== void 0) {
        usageEvent.usage.cache_creation_input_tokens =
          event.usage.cache_creation_input_tokens;
      }
      if (event.usage.cache_read_input_tokens !== void 0) {
        usageEvent.usage.cache_read_input_tokens =
          event.usage.cache_read_input_tokens;
      }
      if (event.usage.server_tool_use !== void 0) {
        usageEvent.usage.server_tool_use = event.usage.server_tool_use;
      }
    }
  });
  const sendUsageEvent = () => {
    if (usageEvent && onUsage) {
      const usagePromise = onUsage(usageEvent, metadata);
      try {
        context.executionCtx.waitUntil(usagePromise);
      } catch {}
      usageEvent = void 0;
      messageActions = [];
    }
  };
  return sendUsageEvent;
}
function pipeStreamWithUsageTracking(stream, sendUsageEvent) {
  const [clientStream, dataStream] = stream.tee();
  dataStream
    .pipeTo(
      new WritableStream({
        close: sendUsageEvent,
        abort: sendUsageEvent
      })
    )
    .catch(sendUsageEvent);
  return clientStream;
}

// src/routes/anthropic.ts
var retryableErrors = /* @__PURE__ */ new Set([
  "AnthropicHttpError_api_error",
  "AnthropicHttpError_overloaded_error",
  "AnthropicHttpError_unknown"
]);
function anthropicRoute(options) {
  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
  return async (context) => {
    if (options?.isAllowed && !options.isAllowed()) {
      return makeErrorResponse("You ran out of tokens.");
    }
    const clonedRequest = context.req.raw.clone();
    const body = await context.req.json();
    const model = body.model;
    const promptMode = options.getPromptMode();
    const { newBody, metadata } = prepareBody(body, model, promptMode);
    clonedRequest.headers.delete("Content-Length");
    const request = new Request(clonedRequest, {
      body: JSON.stringify(newBody)
    });
    async function makeRequest2(req) {
      return await proxyTo(req, {
        target: ANTHROPIC_BASE_URL,
        prefix: "/anthropic",
        stripPrefix: true,
        request: {
          addHeaders: {
            "x-api-key": ANTHROPIC_API_KEY
          }
        }
      }).catch((error) => {
        console.error("Failed to proxy Anthropic request", {
          url: context.req.url,
          error
        });
        Sentry3.captureException(error, {
          tags: {
            name: "proxy-anthropic-request",
            url: context.req.url
          }
        });
        throw new Error(
          `Failed to proxy Anthropic request ${context.req.url}.`,
          { cause: error }
        );
      });
    }
    let response = await makeRequest2(request);
    let retries = 0;
    if (!response.ok || !response.body) {
      const { error } = await parseErrorResponse(response);
      if (retryableErrors.has(error.name)) {
        retries++;
        response = await makeRequest2(request.clone());
      }
    }
    if (!response.ok || !response.body) {
      const { error, requestId } = await parseErrorResponse(response);
      Sentry3.captureException(error, {
        tags: {
          name: "anthropic-error-response",
          url: context.req.url
        },
        extra: {
          requestId,
          userId: options.getUserId(),
          model: newBody?.model || "unknown",
          projectId: options.getProjectId(),
          messageId: options.getMessageId(),
          retries
        }
      });
      return response;
    }
    const parser = new MessageParser();
    const sendUsageEvent = setupUsageTracking(
      parser,
      options.onUsage,
      context,
      metadata
    );
    const stream = response.body.pipeThrough(parser);
    const clientStream = pipeStreamWithUsageTracking(stream, sendUsageEvent);
    return new Response(clientStream, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers
    });
  };
}
function makeErrorResponse(errorMessage) {
  const lines = [
    "event: message_start",
    'data: {"type": "message_start", "message": {"id":"msg_1nZdL29xx5MUA1yADyHTEsnR8uuvGzszyY","type":"message","role":"assistant","content":[],"model":"claude-opus-4-1-20250805","stop_reason":null,"stop_sequence":null,"usage":{"input_tokens":0,"output_tokens":0}}}',
    "",
    "event: content_block_start",
    'data: {"type":"content_block_start","index":0,"content_block":{"type":"text","text":""}}',
    "",
    "event: content_block_delta",
    `data: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"${ERROR_MAGIC_STRING}:${errorMessage}"}}`,
    "",
    "event: content_block_stop",
    'data: {"type":"content_block_stop","index":0}',
    "",
    "event: message_delta",
    'data: {"type":"message_delta","delta":{"stop_reason":"end_turn","stop_sequence":null},"usage":{"output_tokens":0}}',
    "",
    "event: message_stop",
    'data: {"type":"message_stop"}',
    ""
  ];
  return new Response(lines.join("\n"));
}
async function parseErrorResponse(response) {
  let name = "";
  let message = "";
  let requestId;
  try {
    const body = await response.clone().json();
    try {
      console.error(JSON.stringify(body));
    } catch {}
    if (isAnthropicError(body)) {
      name = body.error.type;
      message = body.error.message;
      requestId =
        body.request_id ?? response.headers.get("request-id") ?? void 0;
    }
  } catch {
    name = "unknown";
    message = await response
      .clone()
      .text()
      .catch(
        () =>
          `Unable to parse error response. "${response.statusText} : ${response.status}"`
      );
  }
  const error = new Error(message);
  error.name = `AnthropicHttpError_${name}`;
  return { error, requestId };
}
function isAnthropicError(body) {
  return Boolean(
    body?.type === "error" &&
      body?.error &&
      body?.error?.type &&
      body?.error?.message
  );
}

// ../bolt/app/types/analytics.ts
var MESSAGE_PREFIX = "Bolt";
var AnalyticsTrackEvent = ((AnalyticsTrackEvent2) => {
  AnalyticsTrackEvent2["MessageSent"] = `${MESSAGE_PREFIX} Message sent`;
  AnalyticsTrackEvent2[
    "MessageComplete"
  ] = `${MESSAGE_PREFIX} Message complete`;
  AnalyticsTrackEvent2[
    "MessageCompleteError"
  ] = `${MESSAGE_PREFIX} Message complete Error`;
  AnalyticsTrackEvent2[
    "ErrorReasoningComplete"
  ] = `${MESSAGE_PREFIX} Error reasoning complete`;
  AnalyticsTrackEvent2[
    "ErrorReasoningFailed"
  ] = `${MESSAGE_PREFIX} Error reasoning failed`;
  AnalyticsTrackEvent2[
    "ClassifyAttachmentsComplete"
  ] = `${MESSAGE_PREFIX} Classify attachments complete`;
  AnalyticsTrackEvent2[
    "ClassifyAttachmentsFailed"
  ] = `${MESSAGE_PREFIX} Classify attachments failed`;
  AnalyticsTrackEvent2["ChatCreated"] = `${MESSAGE_PREFIX} Chat created`;
  AnalyticsTrackEvent2[
    "MessageTokenLimt"
  ] = `${MESSAGE_PREFIX} Message token limit`;
  AnalyticsTrackEvent2[
    "BoltConcurrentFreeUsers"
  ] = `${MESSAGE_PREFIX} Concurrent free users limit`;
  AnalyticsTrackEvent2[
    "BoltConcurrentFreeUsersRetry"
  ] = `${MESSAGE_PREFIX} Concurrent free users limit retry`;
  AnalyticsTrackEvent2["APIForbidden"] = `${MESSAGE_PREFIX} API forbidden`;
  AnalyticsTrackEvent2[
    "AnthropicCountTokensFailed"
  ] = `${MESSAGE_PREFIX} Anthropic count tokens failed`;
  AnalyticsTrackEvent2[
    "AnthropicAPIFailure"
  ] = `${MESSAGE_PREFIX} Anthropic API failure`;
  AnalyticsTrackEvent2[
    "AnthropicAPIRateLimit"
  ] = `${MESSAGE_PREFIX} Anthropic API rate limit`;
  AnalyticsTrackEvent2[
    "AnthropicAPIOverloaded"
  ] = `${MESSAGE_PREFIX} Anthropic API overloaded`;
  AnalyticsTrackEvent2[
    "AnthropicAPIRequestTooLarge"
  ] = `${MESSAGE_PREFIX} Anthropic API request too large`;
  AnalyticsTrackEvent2[
    "AnthropicAPICreditBalanceLow"
  ] = `${MESSAGE_PREFIX} Anthropic API credit balance low`;
  AnalyticsTrackEvent2[
    "SiteDeployDialogOpen"
  ] = `${MESSAGE_PREFIX} Site deploy dialog open`;
  AnalyticsTrackEvent2[
    "AnthropicUnknownToolCall"
  ] = `${MESSAGE_PREFIX} Anthropic unknown tool call`;
  AnalyticsTrackEvent2[
    "AnthropicMaxContextSizeReached"
  ] = `${MESSAGE_PREFIX} Anthropic max context size reached`;
  AnalyticsTrackEvent2[
    "AnthropicMaxImageSizeExceeded"
  ] = `${MESSAGE_PREFIX} Anthropic max image size exceeded`;
  AnalyticsTrackEvent2[
    "AnthropicPdfPageLimitExceeded"
  ] = `${MESSAGE_PREFIX} Anthropic PDF page limit exceeded`;
  AnalyticsTrackEvent2[
    "AnthropicMaxContextSizeWithPlainTextUploadExceeded"
  ] = `${MESSAGE_PREFIX} Anthropic max context size with plain text document upload exceeded`;
  AnalyticsTrackEvent2[
    "AnthropicEmptyImage"
  ] = `${MESSAGE_PREFIX} Anthropic empty image`;
  AnalyticsTrackEvent2[
    "AnthropicUserCancellation"
  ] = `${MESSAGE_PREFIX} Anthropic user cancellation`;
  AnalyticsTrackEvent2[
    "AnthropicAISDKError"
  ] = `${MESSAGE_PREFIX} Anthropic AI SDK error`;
  AnalyticsTrackEvent2[
    "AnthropicContentPolicyViolation"
  ] = `${MESSAGE_PREFIX} Anthropic content policy violation`;
  AnalyticsTrackEvent2[
    "SiteDeploySuccess"
  ] = `${MESSAGE_PREFIX} Site deploy success`;
  AnalyticsTrackEvent2[
    "SiteDeployFailure"
  ] = `${MESSAGE_PREFIX} Site deploy failure`;
  AnalyticsTrackEvent2[
    "SiteNetlifyLogsFailure"
  ] = `${MESSAGE_PREFIX} Site Netlify logs failure`;
  AnalyticsTrackEvent2[
    "SiteBuildFailed"
  ] = `${MESSAGE_PREFIX} Site build failure`;
  AnalyticsTrackEvent2[
    "DailyTokenLimitReached"
  ] = `${MESSAGE_PREFIX} Daily token limit reached`;
  AnalyticsTrackEvent2[
    "MonthlyTokenLimitReached"
  ] = `${MESSAGE_PREFIX} Monthly token limit reached`;
  AnalyticsTrackEvent2[
    "PercentageOfTokensUsed"
  ] = `${MESSAGE_PREFIX} Percentage of tokens used`;
  AnalyticsTrackEvent2["TemplateUsed"] = `${MESSAGE_PREFIX} Template used`;
  AnalyticsTrackEvent2["NoTemplateUsed"] = `${MESSAGE_PREFIX} No template used`;
  AnalyticsTrackEvent2[
    "RailsApiCallFailed"
  ] = `${MESSAGE_PREFIX} Rails api call failed`;
  AnalyticsTrackEvent2[
    "MessageStreamStarted"
  ] = `${MESSAGE_PREFIX} Message stream started`;
  AnalyticsTrackEvent2[
    "ChatCancelled"
  ] = `${MESSAGE_PREFIX} Chat cancelled by user`;
  AnalyticsTrackEvent2[
    "ChatError"
  ] = `${MESSAGE_PREFIX} Chat stopped due to an error`;
  AnalyticsTrackEvent2[
    "GrowSurfFailFetchReferrals"
  ] = `${MESSAGE_PREFIX} Growsurf Failed Fetch Referrals`;
  AnalyticsTrackEvent2[
    "RequestPerChatId"
  ] = `${MESSAGE_PREFIX} Request id mapped to chat id`;
  AnalyticsTrackEvent2["InvalidHunk"] = `${MESSAGE_PREFIX} Invalid hunk`;
  AnalyticsTrackEvent2["FixingFile"] = `${MESSAGE_PREFIX} Fixing file`;
  AnalyticsTrackEvent2[
    "DiffFinishedStreaming"
  ] = `${MESSAGE_PREFIX} Diff finished streaming`;
  AnalyticsTrackEvent2[
    "LazinessPresent"
  ] = `${MESSAGE_PREFIX} Laziness present`;
  AnalyticsTrackEvent2[
    "TokenRequestUpdateFailed"
  ] = `${MESSAGE_PREFIX} Token request update failed`;
  AnalyticsTrackEvent2[
    "CallDeployLLM"
  ] = `${MESSAGE_PREFIX} Call deploy fast llm`;
  AnalyticsTrackEvent2["CallDeployZero"] = `${MESSAGE_PREFIX} Call deploy zero`;
  AnalyticsTrackEvent2[
    "ErrorQueueSendFailed"
  ] = `${MESSAGE_PREFIX} Error queue send failed`;
  AnalyticsTrackEvent2["OutOfMemory"] = `${MESSAGE_PREFIX} Out of memory`;
  AnalyticsTrackEvent2[
    "WebContainerStartupError"
  ] = `${MESSAGE_PREFIX} WebContainer startup error`;
  AnalyticsTrackEvent2[
    "WebContainerStartupTimeout"
  ] = `${MESSAGE_PREFIX} WebContainer startup timeout`;
  AnalyticsTrackEvent2[
    "RateLimitUpdateFailed"
  ] = `${MESSAGE_PREFIX} Rate limit update failed`;
  AnalyticsTrackEvent2[
    "RateLimitUpdateDebug"
  ] = `${MESSAGE_PREFIX} Rate limit update debug`;
  AnalyticsTrackEvent2[
    "RateLimitForUnknownMessage"
  ] = `${MESSAGE_PREFIX} Rate limit for unknown message`;
  AnalyticsTrackEvent2[
    "DeprecatedDeployInfoUsed"
  ] = `${MESSAGE_PREFIX} Deprecated deploy info used`;
  AnalyticsTrackEvent2[
    "DBMigrationWithTransaction"
  ] = `${MESSAGE_PREFIX} DB Migration with transaction`;
  AnalyticsTrackEvent2[
    "UpdateSupabaseMigrationTableFailed"
  ] = `${MESSAGE_PREFIX} Update supabase migration table failed`;
  AnalyticsTrackEvent2["UserTokenReset"] = `${MESSAGE_PREFIX} User token reset`;
  AnalyticsTrackEvent2[
    "OrganizationMemberTokenReset"
  ] = `${MESSAGE_PREFIX} Organization member token reset`;
  AnalyticsTrackEvent2[
    "SupabaseConnectionFailed"
  ] = `${MESSAGE_PREFIX} Error setting up supabase`;
  AnalyticsTrackEvent2[
    "SupabaseConnectionSuccess"
  ] = `${MESSAGE_PREFIX} Success setting up supabase`;
  AnalyticsTrackEvent2[
    "SupabaseTokenRefreshFailed"
  ] = `${MESSAGE_PREFIX} Failed to refresh Supabase token`;
  AnalyticsTrackEvent2[
    "SupabaseApiTokenRevoked"
  ] = `${MESSAGE_PREFIX} Supabase API token revoked`;
  AnalyticsTrackEvent2[
    "SupabaseFetchApiTokenFailed"
  ] = `${MESSAGE_PREFIX} Failed to fetch Supabase API token`;
  AnalyticsTrackEvent2[
    "SupabaseRefreshContextFailed"
  ] = `${MESSAGE_PREFIX} Refreshing supabase context failed`;
  AnalyticsTrackEvent2[
    "SupabaseRefreshContextSuccess"
  ] = `${MESSAGE_PREFIX} Refreshing supabase context success`;
  AnalyticsTrackEvent2[
    "RailsUpdateThirdPartyTokenFailed"
  ] = `${MESSAGE_PREFIX} Failed to update third party tokens in rails`;
  AnalyticsTrackEvent2[
    "RailsFetchThirdPartyTokenFailed"
  ] = `${MESSAGE_PREFIX} Failed to fetch third party tokens in rails`;
  AnalyticsTrackEvent2[
    "RailsFetchOneTimeTokenFailed"
  ] = `${MESSAGE_PREFIX} Failed to fetch one time token in rails`;
  AnalyticsTrackEvent2[
    "MissingExportUnsupportedFormat"
  ] = `${MESSAGE_PREFIX} Missing export in svelte/vue`;
  AnalyticsTrackEvent2[
    "InvalidBoltActionType"
  ] = `${MESSAGE_PREFIX} Invalid BoltAction type`;
  AnalyticsTrackEvent2[
    "NothingToDefaultExport"
  ] = `${MESSAGE_PREFIX} Cannot find any identifiers to export as default`;
  AnalyticsTrackEvent2["BracketFixing"] = `${MESSAGE_PREFIX} Fixing brackets`;
  AnalyticsTrackEvent2[
    "AnalysisDuration"
  ] = `${MESSAGE_PREFIX} Analysis Duration`;
  AnalyticsTrackEvent2[
    "WatcherExpectedEvents"
  ] = `${MESSAGE_PREFIX} Watcher has not received all expected events`;
  AnalyticsTrackEvent2[
    "ReferralTokensAdded"
  ] = `${MESSAGE_PREFIX} Referral tokens added`;
  AnalyticsTrackEvent2[
    "RepeatingUserError"
  ] = `${MESSAGE_PREFIX} Repeating user error`;
  AnalyticsTrackEvent2[
    "ProbablyFixedError"
  ] = `${MESSAGE_PREFIX} Probably fixed an error`;
  AnalyticsTrackEvent2[
    "AttemptFix"
  ] = `${MESSAGE_PREFIX} Attempt Fix was clicked`;
  AnalyticsTrackEvent2[
    "UserlandError"
  ] = `${MESSAGE_PREFIX} Error was thrown in userland`;
  AnalyticsTrackEvent2["UseModel"] = `${MESSAGE_PREFIX} Use model`;
  AnalyticsTrackEvent2["CacheCreate"] = `${MESSAGE_PREFIX} Cache create`;
  AnalyticsTrackEvent2[
    "FetchSchemaFromContextFailed"
  ] = `${MESSAGE_PREFIX} Fetching schema from context failed`;
  AnalyticsTrackEvent2[
    "StartFromFigmaFrame"
  ] = `${MESSAGE_PREFIX} Start from Figma frame`;
  AnalyticsTrackEvent2["ConnectToFigma"] = `${MESSAGE_PREFIX} Connect to Figma`;
  AnalyticsTrackEvent2[
    "ImportFigmaFrame"
  ] = `${MESSAGE_PREFIX} Import Figma frame`;
  AnalyticsTrackEvent2[
    "ImportedFigmaFrame"
  ] = `${MESSAGE_PREFIX} Imported Figma frame`;
  AnalyticsTrackEvent2[
    "FailedFigmaFrameImport"
  ] = `${MESSAGE_PREFIX} Failed Figma frame import`;
  AnalyticsTrackEvent2[
    "StripeWebhookCreationFailed"
  ] = `${MESSAGE_PREFIX} Stripe Webhook Creation Failed`;
  AnalyticsTrackEvent2[
    "StripeProductsSaveFailed"
  ] = `${MESSAGE_PREFIX} Stripe Products persistence Failed`;
  AnalyticsTrackEvent2[
    "StripeAPIKeySet"
  ] = `${MESSAGE_PREFIX} Stripe API Key Set`;
  AnalyticsTrackEvent2[
    "StripeInitialSetup"
  ] = `${MESSAGE_PREFIX} Stripe Initial Setup`;
  AnalyticsTrackEvent2[
    "StripeProductUpdated"
  ] = `${MESSAGE_PREFIX} Stripe Product Updated`;
  AnalyticsTrackEvent2[
    "StripeErrorDuringSetup"
  ] = `${MESSAGE_PREFIX} Stripe Error During Setup`;
  AnalyticsTrackEvent2[
    "EntriInitialSetup"
  ] = `${MESSAGE_PREFIX} Entri Initial Setup`;
  AnalyticsTrackEvent2[
    "EntriHyperlinksGenerated"
  ] = `${MESSAGE_PREFIX} Entri Hyperlinks Generated`;
  AnalyticsTrackEvent2[
    "EntriSellClicked"
  ] = `${MESSAGE_PREFIX} Entri Sell Clicked`;
  AnalyticsTrackEvent2[
    "EntriConnectClicked"
  ] = `${MESSAGE_PREFIX} Entri Connect Clicked`;
  AnalyticsTrackEvent2[
    "EdgeFunctionDeploySuccess"
  ] = `${MESSAGE_PREFIX} Edge function deploy success`;
  AnalyticsTrackEvent2[
    "EdgeFunctionDeployFailure"
  ] = `${MESSAGE_PREFIX} Edge function deploy failure`;
  AnalyticsTrackEvent2[
    "QuickActionUsed"
  ] = `${MESSAGE_PREFIX} Quick action used`;
  AnalyticsTrackEvent2[
    "UserRollbackToPreviousMessageStarted"
  ] = `${MESSAGE_PREFIX} User rolled back to previous message started`;
  AnalyticsTrackEvent2[
    "UserRollbackToPreviousMessageSuccess"
  ] = `${MESSAGE_PREFIX} User rolled back to previous message success`;
  AnalyticsTrackEvent2[
    "UserRollbackToPreviousMessageFailure"
  ] = `${MESSAGE_PREFIX} User rolled back to previous message failure`;
  AnalyticsTrackEvent2[
    "EnhancedPrompt"
  ] = `${MESSAGE_PREFIX} Enhanced prompt success`;
  AnalyticsTrackEvent2[
    "EnhancedPromptFailure"
  ] = `${MESSAGE_PREFIX} Enhanced prompt failure`;
  AnalyticsTrackEvent2[
    "EntriWebhookNetlifyFailure"
  ] = `${MESSAGE_PREFIX} Entri Webhook Netlify failure`;
  AnalyticsTrackEvent2[
    "EntriWebhookInvalidPayload"
  ] = `${MESSAGE_PREFIX} Entri Webhook Invalid payload`;
  AnalyticsTrackEvent2[
    "EntriWebhookSuccess"
  ] = `${MESSAGE_PREFIX} Entri Webhook Success`;
  AnalyticsTrackEvent2[
    "UsesInspectedElement"
  ] = `${MESSAGE_PREFIX} Used inspected element`;
  AnalyticsTrackEvent2[
    "ResetClaudeCodeContext"
  ] = `${MESSAGE_PREFIX} Reset Claude Code context`;
  AnalyticsTrackEvent2[
    "DuplicateProjectSuccess"
  ] = `${MESSAGE_PREFIX} Duplicate Project success`;
  AnalyticsTrackEvent2[
    "DuplicateIntegrationsFailure"
  ] = `${MESSAGE_PREFIX} Duplicate Integrations failure`;
  AnalyticsTrackEvent2[
    "GithubRepoCreated"
  ] = `${MESSAGE_PREFIX} User created GitHub repository`;
  AnalyticsTrackEvent2[
    "GithubRepoCloneStarted"
  ] = `${MESSAGE_PREFIX} User opened project linked to GitHub repository`;
  AnalyticsTrackEvent2[
    "GithubRepoCloned"
  ] = `${MESSAGE_PREFIX} User cloned a project linked to GitHub successfully`;
  AnalyticsTrackEvent2[
    "GithubRepoCloneFailed"
  ] = `${MESSAGE_PREFIX} User failed to clone project linked to GitHub`;
  AnalyticsTrackEvent2[
    "GithubPull"
  ] = `${MESSAGE_PREFIX} User pulled new changes from GitHub repository`;
  AnalyticsTrackEvent2[
    "GithubRepoImportStarted"
  ] = `${MESSAGE_PREFIX} User started importing GitHub repository`;
  AnalyticsTrackEvent2[
    "GithubRepoImported"
  ] = `${MESSAGE_PREFIX} User imported GitHub repository successfully`;
  AnalyticsTrackEvent2[
    "GithubRepoImportFailed"
  ] = `${MESSAGE_PREFIX} Failed GitHub repository import`;
  AnalyticsTrackEvent2[
    "GithubBranchCreated"
  ] = `${MESSAGE_PREFIX} User created GitHub branch`;
  AnalyticsTrackEvent2[
    "GithubConflict"
  ] = `${MESSAGE_PREFIX} Failed push to GitHub`;
  AnalyticsTrackEvent2[
    "GithubConflictRetried"
  ] = `${MESSAGE_PREFIX} User retried message after failed push`;
  AnalyticsTrackEvent2[
    "GithubConflictDiscarded"
  ] = `${MESSAGE_PREFIX} User discarded changes after failed push`;
  AnalyticsTrackEvent2[
    "AnalyzeAttachmentsFailed"
  ] = `${MESSAGE_PREFIX} Failed to analyze attachments`;
  AnalyticsTrackEvent2[
    "StarterPillUsed"
  ] = `${MESSAGE_PREFIX} Starter pill used`;
  AnalyticsTrackEvent2[
    "PromptLibraryOpened"
  ] = `${MESSAGE_PREFIX} Prompt Library opened`;
  AnalyticsTrackEvent2[
    "PromptLibraryPromptUsed"
  ] = `${MESSAGE_PREFIX} Prompt Library prompt used`;
  AnalyticsTrackEvent2[
    "PromptLibraryPromptStarred"
  ] = `${MESSAGE_PREFIX} Prompt Library prompt starred`;
  AnalyticsTrackEvent2[
    "PromptLibraryPromptCreated"
  ] = `${MESSAGE_PREFIX} Prompt Library prompt created`;
  AnalyticsTrackEvent2[
    "PromptLibraryPromptUpdated"
  ] = `${MESSAGE_PREFIX} Prompt Library prompt updated`;
  AnalyticsTrackEvent2[
    "PromptLibraryCategoryCreated"
  ] = `${MESSAGE_PREFIX} Prompt Library category created`;
  AnalyticsTrackEvent2[
    "NpmInstallFailed"
  ] = `${MESSAGE_PREFIX} Npm Install failed`;
  AnalyticsTrackEvent2[
    "NpmInstallNeverRan"
  ] = `${MESSAGE_PREFIX} Npm Install added but not run`;
  AnalyticsTrackEvent2[
    "UserLoginCompleted"
  ] = `${MESSAGE_PREFIX} User Login Completed`;
  AnalyticsTrackEvent2[
    "UserLoginStarted"
  ] = `${MESSAGE_PREFIX} User Login Started`;
  AnalyticsTrackEvent2[
    "LoginDialogOpen"
  ] = `${MESSAGE_PREFIX} Login Dialog Open`;
  AnalyticsTrackEvent2[
    "LoginDialogClosed"
  ] = `${MESSAGE_PREFIX} Login Dialog Closed`;
  AnalyticsTrackEvent2["NpmUpgrade"] = `${MESSAGE_PREFIX} NPM Upgrade`;
  AnalyticsTrackEvent2[
    "NpmUpgradeNotPossible"
  ] = `${MESSAGE_PREFIX} NPM Upgrade not possible`;
  AnalyticsTrackEvent2[
    "EnterpriseContactUsClicked"
  ] = `${MESSAGE_PREFIX} Enterprise Contact Us Clicked`;
  AnalyticsTrackEvent2[
    "CompatibilityWarningDialogShown"
  ] = `${MESSAGE_PREFIX} Compatibility Warning Dialog Shown`;
  AnalyticsTrackEvent2[
    "DowngradeToFreePlanConfirmed"
  ] = `${MESSAGE_PREFIX} Downgrade to Free Plan Confirmed`;
  AnalyticsTrackEvent2[
    "ConfirmDowngradeToFreePlanCanceled"
  ] = `${MESSAGE_PREFIX} Confirm Downgrade to Free Plan Canceled`;
  AnalyticsTrackEvent2[
    "FailedToStoreDebugInfo"
  ] = `${MESSAGE_PREFIX} Failed to store debug info`;
  AnalyticsTrackEvent2["TokensConsumed"] = `${MESSAGE_PREFIX} Tokens consumed`;
  AnalyticsTrackEvent2["RegistryAdded"] = `${MESSAGE_PREFIX} Registry added`;
  AnalyticsTrackEvent2[
    "RegistryUpdated"
  ] = `${MESSAGE_PREFIX} Registry updated`;
  AnalyticsTrackEvent2[
    "RegistryDeleted"
  ] = `${MESSAGE_PREFIX} Registry deleted`;
  AnalyticsTrackEvent2[
    "TeamPromptUpdated"
  ] = `${MESSAGE_PREFIX} Team prompt updated`;
  AnalyticsTrackEvent2[
    "PackagePromptAdded"
  ] = `${MESSAGE_PREFIX} Package prompt added`;
  AnalyticsTrackEvent2[
    "PackagePromptUpdated"
  ] = `${MESSAGE_PREFIX} Package prompt updated`;
  AnalyticsTrackEvent2[
    "PackagePromptDeleted"
  ] = `${MESSAGE_PREFIX} Package prompt deleted`;
  AnalyticsTrackEvent2[
    "CreateTeamMenuClicked"
  ] = `${MESSAGE_PREFIX} Create Team Clicked`;
  AnalyticsTrackEvent2[
    "PricingPageOpened"
  ] = `${MESSAGE_PREFIX} Pricing Page Opened`;
  AnalyticsTrackEvent2[
    "CreateTeamModalOpened"
  ] = `${MESSAGE_PREFIX} Create Team Modal Opened`;
  AnalyticsTrackEvent2[
    "TeamSetupStarted"
  ] = `${MESSAGE_PREFIX} Team Setup Started`;
  AnalyticsTrackEvent2[
    "TeamProviderSelected"
  ] = `${MESSAGE_PREFIX} Team Provider Selected`;
  AnalyticsTrackEvent2[
    "TeamSlugEntered"
  ] = `${MESSAGE_PREFIX} Team Slug Entered`;
  AnalyticsTrackEvent2["TeamCreated"] = `${MESSAGE_PREFIX} Team Created`;
  AnalyticsTrackEvent2[
    "TeamCheckoutStarted"
  ] = `${MESSAGE_PREFIX} Team Subscription Checkout Started`;
  AnalyticsTrackEvent2[
    "TeamCheckoutCompleted"
  ] = `${MESSAGE_PREFIX} Team Checkout Completed`;
  AnalyticsTrackEvent2[
    "TeamSignupAbandoned"
  ] = `${MESSAGE_PREFIX} Team Signup Abandoned`;
  AnalyticsTrackEvent2[
    "TeamSettingsModalOpened"
  ] = `${MESSAGE_PREFIX} Team Settings Modal Opened`;
  AnalyticsTrackEvent2[
    "TokenSettingsModalOpened"
  ] = `${MESSAGE_PREFIX} Token Settings Modal Opened`;
  AnalyticsTrackEvent2[
    "TeamMembersChangeConfirmationModalOpened"
  ] = `${MESSAGE_PREFIX} Team Members Change Confirmation Modal Opened`;
  AnalyticsTrackEvent2[
    "AccountSelected"
  ] = `${MESSAGE_PREFIX} Account Selected`;
  AnalyticsTrackEvent2[
    "NetworkFailureRecovered"
  ] = `${MESSAGE_PREFIX} Network Failure Recovered`;
  AnalyticsTrackEvent2[
    "UpgradePlanClicked"
  ] = `${MESSAGE_PREFIX} Upgrade Plan Clicked`;
  AnalyticsTrackEvent2[
    "ManageSubscriptionClicked"
  ] = `${MESSAGE_PREFIX} Manage Subscription Clicked`;
  AnalyticsTrackEvent2[
    "PlanChangeStarted"
  ] = `${MESSAGE_PREFIX} Plan Change Started`;
  AnalyticsTrackEvent2[
    "BillingIntervalChanged"
  ] = `${MESSAGE_PREFIX} Billing Interval Changed`;
  AnalyticsTrackEvent2[
    "ProPlanUpgradeClicked"
  ] = `${MESSAGE_PREFIX} Pro Plan Upgrade Clicked`;
  AnalyticsTrackEvent2[
    "TeamPlanUpgradeClicked"
  ] = `${MESSAGE_PREFIX} Team Plan Upgrade Clicked`;
  AnalyticsTrackEvent2[
    "PlanCardClicked"
  ] = `${MESSAGE_PREFIX} Plan Card Clicked`;
  AnalyticsTrackEvent2[
    "CancelSubscriptionClicked"
  ] = `${MESSAGE_PREFIX} Cancel Subscription Clicked`;
  AnalyticsTrackEvent2[
    "SubscriptionCancellationConfirmed"
  ] = `${MESSAGE_PREFIX} Subscription Cancellation Confirmed`;
  AnalyticsTrackEvent2[
    "SubscriptionCancellationCanceled"
  ] = `${MESSAGE_PREFIX} Subscription Cancellation Canceled`;
  AnalyticsTrackEvent2[
    "PlanChangeFailed"
  ] = `${MESSAGE_PREFIX} Plan Change Failed`;
  AnalyticsTrackEvent2[
    "BillingPortalRedirectFailed"
  ] = `${MESSAGE_PREFIX} Billing Portal Redirect Failed`;
  AnalyticsTrackEvent2[
    "NetworkFailureRecovery"
  ] = `${MESSAGE_PREFIX} Network Failure Recovery`;
  AnalyticsTrackEvent2[
    "NetlifyDomainPurchased"
  ] = `${MESSAGE_PREFIX} Netlify Domain Purchased`;
  AnalyticsTrackEvent2[
    "BoltSubdomainUpdated"
  ] = `${MESSAGE_PREFIX} Bolt Subdomain Updated`;
  AnalyticsTrackEvent2[
    "MonthlySpendingLimitChanged"
  ] = `${MESSAGE_PREFIX} Monthly Spending Limit Changed`;
  AnalyticsTrackEvent2[
    "TeamMemberInvited"
  ] = `${MESSAGE_PREFIX} Team Member Invited`;
  AnalyticsTrackEvent2[
    "TeamMemberInvitationAccepted"
  ] = `${MESSAGE_PREFIX} Team Member Invitation Accepted`;
  AnalyticsTrackEvent2[
    "TeamMemberInvitationDeclined"
  ] = `${MESSAGE_PREFIX} Team Member Invitation Declined`;
  AnalyticsTrackEvent2[
    "TeamMemberInvitationResent"
  ] = `${MESSAGE_PREFIX} Team Member Invitation Resent`;
  AnalyticsTrackEvent2[
    "TeamMemberRoleChanged"
  ] = `${MESSAGE_PREFIX} Team Member Role Changed`;
  AnalyticsTrackEvent2[
    "TeamMemberUpgraded"
  ] = `${MESSAGE_PREFIX} Team Member Upgraded`;
  AnalyticsTrackEvent2[
    "TeamMemberDowngraded"
  ] = `${MESSAGE_PREFIX} Team Member Downgraded`;
  AnalyticsTrackEvent2[
    "TeamMemberRemoved"
  ] = `${MESSAGE_PREFIX} Team Member Removed`;
  AnalyticsTrackEvent2[
    "TeamMemberUpgradeRequested"
  ] = `${MESSAGE_PREFIX} Team Member Upgrade Requested`;
  AnalyticsTrackEvent2[
    "ClaudeCodeServerInvalidDiff"
  ] = `${MESSAGE_PREFIX} Claude Code Server Invalid Diff`;
  AnalyticsTrackEvent2[
    "ClaudeCodeTokenProcessingFailed"
  ] = `${MESSAGE_PREFIX} Claude Code token processing failed`;
  AnalyticsTrackEvent2[
    "ClaudeCodeServerSuccess"
  ] = `${MESSAGE_PREFIX} Claude Code Server Success`;
  AnalyticsTrackEvent2[
    "ClaudeCodeServerError"
  ] = `${MESSAGE_PREFIX} Claude Code Server Error`;
  AnalyticsTrackEvent2[
    "ClaudeCodeToolCallSuccess"
  ] = `${MESSAGE_PREFIX} Tool Call Success`;
  AnalyticsTrackEvent2[
    "ClaudeCodeToolCallFailure"
  ] = `${MESSAGE_PREFIX} Tool Call Failure`;
  AnalyticsTrackEvent2[
    "ClaudeCodeTokenUsageFailure"
  ] = `${MESSAGE_PREFIX} Claude Code Token Usage Failure`;
  AnalyticsTrackEvent2[
    "ClaudeCodeRefactorCode"
  ] = `${MESSAGE_PREFIX} Claude Code Refactor Code`;
  AnalyticsTrackEvent2[
    "ClaudeCodeNpmRegistryTokenFailure"
  ] = `${MESSAGE_PREFIX} Claude Code Npm Registry Token Failure`;
  AnalyticsTrackEvent2[
    "ClaudeCodeEmptyImageDetected"
  ] = `${MESSAGE_PREFIX} Claude Code empty image detected`;
  AnalyticsTrackEvent2[
    "VersionHistoryPanelOpened"
  ] = `${MESSAGE_PREFIX} Version History panel opened`;
  AnalyticsTrackEvent2[
    "VersionHistorySnapshotPreviewedFromChat"
  ] = `${MESSAGE_PREFIX} Version History snapshot previewed from chat`;
  AnalyticsTrackEvent2[
    "VersionHistorySnapshotPreviewedFromHistoryPanel"
  ] = `${MESSAGE_PREFIX} Version History snapshot previewed from version history panel`;
  AnalyticsTrackEvent2[
    "VersionHistoryPreviewExited"
  ] = `${MESSAGE_PREFIX} Version History preview exited`;
  AnalyticsTrackEvent2[
    "VersionHistoryBookmarkAdded"
  ] = `${MESSAGE_PREFIX} Version History bookmark added`;
  AnalyticsTrackEvent2[
    "VersionHistoryBookmarkRemoved"
  ] = `${MESSAGE_PREFIX} Version History bookmark removed`;
  AnalyticsTrackEvent2[
    "VersionHistorySnapshotRenamed"
  ] = `${MESSAGE_PREFIX} Version History snapshot renamed`;
  AnalyticsTrackEvent2[
    "VersionHistoryRestoreModalOpened"
  ] = `${MESSAGE_PREFIX} Version History restore modal opened`;
  AnalyticsTrackEvent2[
    "VersionHistoryRestoreModalCancelled"
  ] = `${MESSAGE_PREFIX} Version History restore modal cancelled`;
  AnalyticsTrackEvent2[
    "VersionHistoryRestoreStarted"
  ] = `${MESSAGE_PREFIX} Version History restore started`;
  AnalyticsTrackEvent2[
    "VersionHistoryRestoreSucceeded"
  ] = `${MESSAGE_PREFIX} Version History restore succeeded`;
  AnalyticsTrackEvent2[
    "VersionHistoryRestoreFailed"
  ] = `${MESSAGE_PREFIX} Version History restore failed`;
  AnalyticsTrackEvent2[
    "VersionHistoryHelpButtonClicked"
  ] = `${MESSAGE_PREFIX} Version History help button clicked`;
  AnalyticsTrackEvent2[
    "ProjectDownloaded"
  ] = `${MESSAGE_PREFIX} Project downloaded as zip`;
  AnalyticsTrackEvent2[
    "ProjectOpenedInStackBlitz"
  ] = `${MESSAGE_PREFIX} Project opened in StackBlitz`;
  AnalyticsTrackEvent2[
    "EndOfStreamNotFoundRecovered"
  ] = `${MESSAGE_PREFIX} End of stream not found recovered`;
  AnalyticsTrackEvent2[
    "DatabaseCtaClicked"
  ] = `${MESSAGE_PREFIX} User clicks to add database`;
  AnalyticsTrackEvent2[
    "DatabaseModalOpened"
  ] = `${MESSAGE_PREFIX} Database setup modal shown`;
  AnalyticsTrackEvent2[
    "DatabaseDeleted"
  ] = `${MESSAGE_PREFIX} User deletes database along with project`;
  AnalyticsTrackEvent2[
    "DatabaseDataQueried"
  ] = `${MESSAGE_PREFIX} User clicks query the database`;
  AnalyticsTrackEvent2["SwitchAgent"] = `${MESSAGE_PREFIX} Switch Agent`;
  AnalyticsTrackEvent2["UnlinkDir"] = `${MESSAGE_PREFIX} Unlink Directory`;
  return AnalyticsTrackEvent2;
})(AnalyticsTrackEvent || {});

// src/services/bolt.ts
import { setTimeout as setTimeout2 } from "node:timers/promises";

// ../bolt/app/lib/.server/llm/providers/provider-registry.ts
var BEDROCK_TO_ANTHROPIC_MAP = {
  "anthropic.claude-3-5-sonnet-20241022-v2:0": "claude-3-5-sonnet-20241022",
  "anthropic.claude-3-5-haiku-20241022-v1:0": "claude-3-5-haiku-20241022",
  "us.anthropic.claude-haiku-4-5-20251001-v1:0": "claude-haiku-4-5-20251001",
  "global.anthropic.claude-sonnet-4-5-20250929-v1:0":
    "claude-sonnet-4-5-20250929"
};
var ANTHROPIC_MODEL_CONFIGS = createModelConfigs({
  "claude-sonnet-4-5-20250929": {
    maxOutputTokens: 64e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    thinkingBudget: 8192,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 1e4,
      webFetch: 0
    }
  },
  "claude-4-opus-20250514": {
    maxOutputTokens: 65536,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    thinkingBudget: 8192,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 18.75,
      cacheRead: 1.5,
      completion: 75,
      prompt: 15,
      webSearch: 1e4,
      webFetch: 0
    }
  },
  "claude-4-sonnet-20250514": {
    maxOutputTokens: 64e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    thinkingBudget: 8192,
    contextWindow: {
      default: 5e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 1e4,
      webFetch: 0
    }
  },
  "claude-3-7-sonnet-20250219": {
    /**
     * Claude 3.7 Sonnet supports up to 128K tokens but requires the `output-128k-2025-02-19` beta header.
     */
    maxOutputTokens: 128e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    /**
     * Up to 64K tokens. Larger budgets can improve response quality by enabling more thorough analysis for complex
     * problems, although Claude may not use the entire budget allocated, especially at ranges above 32K.
     *
     * @see https://docs.anthropic.com/en/docs/about-claude/models/all-models#model-comparison-table
     */
    thinkingBudget: 8192,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 0,
      webFetch: 0
    }
  },
  "claude-3-5-sonnet-20241022": {
    maxOutputTokens: 8192,
    supportsCaching: true,
    supportsThinking: false,
    supportsSearchGrounding: false,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 3.75,
      cacheRead: 0.3,
      completion: 15,
      prompt: 3,
      webSearch: 0,
      webFetch: 0
    }
  },
  "claude-3-5-haiku-20241022": {
    maxOutputTokens: 8192,
    supportsCaching: true,
    supportsThinking: false,
    supportsSearchGrounding: false,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 1,
      cacheRead: 0.08,
      completion: 4,
      prompt: 0.8,
      webSearch: 0,
      webFetch: 0
    }
  },
  "claude-haiku-4-5-20251001": {
    maxOutputTokens: 64e3,
    supportsCaching: true,
    supportsThinking: true,
    supportsSearchGrounding: false,
    contextWindow: {
      default: 2e5
    },
    prices: {
      cacheCreation: 1.25,
      cacheRead: 0.1,
      completion: 5,
      prompt: 1,
      webSearch: 1e4,
      webFetch: 0
    }
  }
});
var GOOGLE_MODEL_CONFIGS = createModelConfigs({
  "gemini-2.5-pro": {
    maxOutputTokens: 65536,
    supportsCaching: false,
    supportsThinking: true,
    thinkingBudget: 8192,
    supportsSearchGrounding: true,
    contextWindow: {
      default: 1048576
    },
    prices: {
      cacheCreation: tieredPriceCalculator([
        { threshold: 2e5, value: 1.25 },
        { threshold: Infinity, value: 2.5 }
      ]),
      cacheRead: tieredPriceCalculator([
        { threshold: Infinity, value: 0.0375 }
      ]),
      completion: tieredPriceCalculator([
        { threshold: 2e5, value: 10 },
        { threshold: Infinity, value: 15 }
      ]),
      prompt: tieredPriceCalculator([
        { threshold: 2e5, value: 1.25 },
        { threshold: Infinity, value: 2.5 }
      ]),
      // pricing is 1500 requests per day free, then $35 per 1000 requests
      webSearch: 0,
      webFetch: 0
    }
  },
  "gemini-2.5-flash": {
    maxOutputTokens: 65536,
    supportsCaching: false,
    supportsThinking: true,
    thinkingBudget: 8192,
    supportsSearchGrounding: true,
    contextWindow: {
      default: 1048576
    },
    prices: {
      cacheCreation: 1,
      cacheRead: 0.025,
      completion: 0.4,
      prompt: 0.15,
      // pricing is 1500 requests per day free, then $35 per 1000 requests
      webSearch: 0,
      webFetch: 0
    }
  },
  "gemini-2.0-flash-001": {
    maxOutputTokens: 8192,
    supportsCaching: false,
    supportsThinking: false,
    supportsSearchGrounding: true,
    contextWindow: {
      default: 1e6
    },
    prices: {
      cacheCreation: 0.1,
      cacheRead: 0.025,
      completion: 0.4,
      prompt: 0.1,
      // pricing is 1500 requests per day free, then $35 per 1000 requests
      webSearch: 0,
      webFetch: 0
    }
  }
});
var BEDROCK_MODEL_CONFIGS = createModelConfigs({
  "anthropic.claude-3-5-sonnet-20241022-v2:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-3-5-sonnet-20241022"],
    supportsCaching: false
  },
  "global.anthropic.claude-sonnet-4-5-20250929-v1:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-sonnet-4-5-20250929"]
  },
  "anthropic.claude-3-5-haiku-20241022-v1:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-3-5-haiku-20241022"],
    supportsCaching: false
  },
  "us.anthropic.claude-haiku-4-5-20251001-v1:0": {
    ...ANTHROPIC_MODEL_CONFIGS["claude-haiku-4-5-20251001"]
  }
});
var MODEL_CONFIGS = {
  ...ANTHROPIC_MODEL_CONFIGS,
  ...GOOGLE_MODEL_CONFIGS,
  ...BEDROCK_MODEL_CONFIGS
};
var MODEL_ID_LIST = Object.keys(MODEL_CONFIGS);
function createModelConfigs(configs) {
  return Object.fromEntries(
    Object.entries(configs).map(([modelId, config]) => [
      modelId,
      { modelId, ...config }
    ])
  );
}
function tieredPriceCalculator(priceDefinitionTiers) {
  return (promptTokens) => {
    return getTieredValue(promptTokens, priceDefinitionTiers);
  };
}
function getTieredValue(inputValue, tiers) {
  for (const tier of tiers) {
    if (inputValue <= tier.threshold) {
      return tier.value;
    }
  }
  if (tiers.length > 0) {
    return tiers[tiers.length - 1].value;
  }
  throw new Error(
    "Tiered value could not be determined. Ensure tiers are sorted and cover all expected input values!"
  );
}

// src/services/bolt.ts
async function sendTokenUsage({ id, usage, messageActions }, options) {
  const body = {
    messageId: options.messageId,
    traceId: options.traceId ?? void 0,
    idempotencyKey: id,
    usage: {
      promptTokens: usage.input_tokens,
      completionTokens: usage.output_tokens,
      totalTokens: usage.input_tokens + usage.output_tokens
    },
    providerMetadata: {
      anthropic: {
        cacheReadInputTokens: usage.cache_read_input_tokens || 0,
        cacheCreationInputTokens: usage.cache_creation_input_tokens || 0,
        webFetchRequests: usage.server_tool_use?.web_fetch_requests || 0,
        webSearchRequests: usage.server_tool_use?.web_search_requests || 0
      }
    },
    modelId: mapToAnthropicModel(options.model),
    calculationStrategy: "claude-code-agent",
    contextData: {
      useNewFormula: true,
      promptMode: options.promptMode,
      continuationIndex: 0,
      ...(messageActions.length > 0 && { messageActions })
    }
  };
  const response = await makeRequest({
    body,
    accessToken: options.token,
    projectId: options.projectId ?? void 0,
    activeOrganizationId: options.activeOrganizationId ?? void 0
  });
  if (!response.ok) {
    throw new Error(
      `Failed to send token usage: ${response.statusText} (${
        response.status
      }): ${await response.text()}`
    );
  }
  const result = await response.json();
  if (!result.success) {
    throw new Error(`Failed to send token usage: ${result.error}`);
  }
  return {
    tier: result.tier,
    overflow: result.overflow
  };
}
async function makeRequest(options, retryCount = 0) {
  const serverUrl = process.env.BOLT_SERVER_URL ?? "http://localhost:5173";
  try {
    const headers = {
      "Content-Type": "application/json",
      "X-Bolt-Project-Id": options.projectId ?? "<no-project-id>",
      Authorization: `Bearer ${options.accessToken}`
    };
    if (options.activeOrganizationId) {
      const value = encodeURIComponent(
        btoa(String(options.activeOrganizationId))
      );
      headers.Cookie = `activeOrganizationId=${value}`;
    }
    const response = await fetch(
      new URL("/api/claude/token-usage", serverUrl),
      {
        method: "POST",
        headers,
        body: JSON.stringify(options.body)
      }
    );
    if (!response.ok && retryCount < 3) {
      throw new Error("retry");
    }
    return response;
  } catch (error) {
    if (retryCount < 3) {
      await setTimeout2(retryCount * 500);
      return makeRequest(options, retryCount + 1);
    }
    throw error;
  }
}
async function fetchRegistryTokens(accessToken, activeOrganizationId) {
  const serverUrl = process.env.BOLT_SERVER_URL ?? "http://localhost:5173";
  const url = new URL(
    `/api/claude/organizations/${activeOrganizationId}/registries`,
    serverUrl
  );
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Cookie: `activeOrganizationId=${encodeURIComponent(
        btoa(String(activeOrganizationId))
      )}`
    }
  });
  if (!response.ok) {
    throw new Error(
      `Failed to fetch registry tokens: ${response.statusText} (${response.status})`
    );
  }
  return await response.json();
}
function mapToAnthropicModel(providerSpecificModelId) {
  return (
    BEDROCK_TO_ANTHROPIC_MAP[providerSpecificModelId] ||
    providerSpecificModelId ||
    DEFAULT_CLAUDE_CODE_MODEL
  );
}

// ../cloudflare-utils/src/retry.ts
async function retryWithBackoff(operation, options = {}) {
  let retry = options.retries ?? 5;
  let backoff = options.initialBackoff ?? 500;
  let operationError;
  while (retry-- > 0) {
    try {
      return await operation();
    } catch (error) {
      operationError = error;
    }
    await wait(backoff);
    backoff *= 2;
  }
  throw operationError;
}
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// src/utils/analytics.ts
import * as Sentry4 from "@sentry/node";

// src/utils/request-store.ts
var RequestStore = class {
  #data = {};
  #overflowTokens = 0;
  #active = false;
  #traceId;
  parseRequestData(request) {
    return JSON.parse(atob(request.headers.get("X-Bolt-Data") || ""));
  }
  setRequest(request) {
    this.#active = true;
    this.#traceId = request.headers.get("X-Bolt-Trace-Id");
    console.info("Bolt Trace ID:", this.#traceId);
    console.info(
      "Sentry Trace ID:",
      request.headers.get("sentry-trace")?.split("-")[0] ?? "<none>"
    );
    try {
      this.#data = this.parseRequestData(request);
      this.#overflowTokens = 0;
    } catch {}
  }
  isActive() {
    return this.#active;
  }
  getBoltAccessToken() {
    return this.#data.accessToken;
  }
  getProjectId() {
    return this.#data.projectId;
  }
  getUserId() {
    return this.#data.user?.id;
  }
  getMessageId() {
    return this.#data.messageId;
  }
  getActiveOrganizationId() {
    return this.#data.organizationId;
  }
  getFeatureFlags() {
    return this.#data.featureFlags;
  }
  trackUsageOverflow(tokens) {
    this.#overflowTokens += tokens;
  }
  getPromptMode() {
    return this.#data.promptMode;
  }
  getTraceId() {
    return this.#traceId;
  }
  isUserOverBudget() {
    const maxTokens = this.#data.user?.isPaid
      ? TOKEN_OVERFLOW_BUFFER_PAID
      : TOKEN_OVERFLOW_BUFFER_FREE;
    return this.#overflowTokens > 0 && this.#overflowTokens >= maxTokens;
  }
};

// src/utils/analytics.ts
async function sendEventInternal(eventName, properties, requestStore) {
  try {
    const BOLT_SERVER_URL =
      process.env.BOLT_SERVER_URL ?? "http://localhost:5173";
    const accessToken = requestStore.getBoltAccessToken();
    const userId = requestStore.getUserId();
    const projectId = requestStore.getProjectId();
    const activeOrganizationId = requestStore.getActiveOrganizationId();
    const response = await retryWithBackoff(() => {
      const traceId = requestStore.getTraceId();
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      };
      if (traceId) {
        headers["X-Bolt-Trace-Id"] = traceId;
      }
      return fetch(`${BOLT_SERVER_URL}/api/analytics`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          action: "track",
          payload: {
            event: eventName,
            properties: {
              userId,
              projectId,
              activeOrganizationId,
              agent: "claude-code",
              ...properties
            }
          }
        })
      });
    });
    if (!response.ok) {
      console.error(
        "Analytics request failed:",
        response.status,
        response.statusText
      );
      Sentry4.logger.error("Analytics request failed:", {
        response_status: response.status,
        response_status_text: response.statusText
      });
    }
  } catch (error) {
    console.error("Analytics error:", error);
  }
}

// src/routes/anthropic/anthropic-route-options.ts
function getAnthropicRouteOptions(requestStore) {
  return {
    getPromptMode: () => requestStore.getPromptMode() ?? "build",
    getUserId: () => requestStore.getUserId(),
    getProjectId: () => requestStore.getProjectId(),
    isAllowed: () => !requestStore.isUserOverBudget(),
    getMessageId: () => requestStore.getMessageId(),
    onUsage: async (usage, metadata) => {
      try {
        const token = requestStore.getBoltAccessToken();
        const messageId = requestStore.getMessageId();
        const projectId = requestStore.getProjectId();
        const activeOrganizationId = requestStore.getActiveOrganizationId();
        const traceId = requestStore.getTraceId();
        const promptMode = requestStore.getPromptMode() || "build";
        if (!token) {
          throw new Error("No auth token found");
        }
        if (!messageId) {
          throw new Error("No message ID found");
        }
        const result = await sendTokenUsage(usage, {
          token,
          messageId,
          projectId,
          activeOrganizationId,
          traceId,
          model: metadata?.model,
          promptMode
        });
        requestStore.trackUsageOverflow(result.overflow);
      } catch (error) {
        console.error("Failed to send token usage to Bolt server:", error);
        sendEventInternal(
          AnalyticsTrackEvent.ClaudeCodeTokenUsageFailure,
          {
            error
          },
          requestStore
        );
      }
    }
  };
}

// src/routes/bedrock.ts
import { Sha256 } from "@aws-crypto/sha256-js";
import * as Sentry5 from "@sentry/node";
import { SignatureV4 } from "@smithy/signature-v4";

// src/routes/bedrock/bedrock-error-response.ts
import crypto4 from "node:crypto";
import { EventStreamCodec } from "@smithy/eventstream-codec";
import { toUtf8, fromUtf8 } from "@smithy/util-utf8";
function makeBedrockErrorResponse(errorMessage) {
  const events = [
    {
      type: "message_start",
      message: {
        id: "msg_error_" + crypto4.randomUUID(),
        type: "message",
        role: "assistant",
        content: [],
        model: "claude-3-5-haiku-20241022",
        stop_reason: null,
        stop_sequence: null,
        usage: { input_tokens: 0, output_tokens: 0 }
      }
    },
    {
      type: "content_block_start",
      index: 0,
      content_block: { type: "text", text: "" }
    },
    {
      type: "content_block_delta",
      index: 0,
      delta: {
        type: "text_delta",
        text: `${ERROR_MAGIC_STRING}:${errorMessage}`
      }
    },
    {
      type: "content_block_stop",
      index: 0
    },
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: { output_tokens: 0 }
    },
    {
      type: "message_stop"
    }
  ];
  const chunks = [];
  let totalLength = 0;
  for (const event of events) {
    const eventBytes = encodeEventStreamMessage(event);
    chunks.push(eventBytes);
    totalLength += eventBytes.length;
  }
  const fullBuffer = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    fullBuffer.set(chunk, offset);
    offset += chunk.length;
  }
  return new Response(fullBuffer, {
    headers: {
      "content-type": "application/vnd.amazon.eventstream",
      "x-amzn-requestid": crypto4.randomUUID()
    }
  });
}
function encodeEventStreamMessage(message) {
  const codec = new EventStreamCodec(toUtf8, fromUtf8);
  const messageJson = JSON.stringify(message);
  const messageBytes = new TextEncoder().encode(messageJson);
  const base64Message = Buffer.from(messageBytes).toString("base64");
  const payload = JSON.stringify({ bytes: base64Message });
  const payloadBytes = new TextEncoder().encode(payload);
  return codec.encode({
    headers: {
      ":message-type": { type: "string", value: "event" },
      ":event-type": { type: "string", value: "chunk" },
      ":content-type": { type: "string", value: "application/json" }
    },
    body: payloadBytes
  });
}

// src/routes/bedrock/bedrock-message-parser.ts
import { EventStreamCodec as EventStreamCodec2 } from "@smithy/eventstream-codec";
import { toUtf8 as toUtf82, fromUtf8 as fromUtf82 } from "@smithy/util-utf8";
var MESSAGE_HEADER_LENGTH = 4;
var decoder = new TextDecoder();
var BedrockMessageParser = class extends TransformStream {
  #buffer = new Uint8Array(0);
  #listeners = [];
  constructor() {
    const codec = new EventStreamCodec2(toUtf82, fromUtf82);
    super({
      transform: (chunk, controller) => {
        this.#buffer = new Uint8Array([...this.#buffer, ...chunk]);
        while (this.#buffer.length >= MESSAGE_HEADER_LENGTH) {
          const messageLength = new DataView(
            this.#buffer.buffer,
            this.#buffer.byteOffset
          ).getUint32(0, false);
          if (this.#buffer.length < messageLength) {
            break;
          }
          const decoded = codec.decode(this.#buffer.slice(0, messageLength));
          if (decoded.headers[":content-type"]?.value === "application/json") {
            const event = parseEvent(decoded);
            if (event) {
              this.#listeners.forEach((fn) => fn(event));
            }
          }
          this.#buffer = this.#buffer.slice(messageLength);
        }
        controller.enqueue(chunk);
      }
    });
  }
  onEvent(callback) {
    this.#listeners.push(callback);
  }
};
function parseEvent(decoded) {
  const payloadText = decoder.decode(decoded.body);
  const parsed = JSON.parse(payloadText);
  if (parsed.bytes) {
    const decodedBytes = Buffer.from(parsed.bytes, "base64");
    return JSON.parse(decoder.decode(decodedBytes));
  }
  return void 0;
}

// src/routes/bedrock.ts
function bedrockRoute(options) {
  const BEDROCK_AWS_REGION = process.env.BEDROCK_AWS_REGION || "us-west-2";
  const BEDROCK_HOST = `bedrock-runtime.${BEDROCK_AWS_REGION}.amazonaws.com`;
  return async (context) => {
    if (options?.isAllowed && !options.isAllowed()) {
      return makeBedrockErrorResponse("You ran out of tokens.");
    }
    const body = await context.req.json();
    const pathMatch = context.req.path.match(
      /\/bedrock\/model\/([^/]+)\/(invoke(?:-with-response-stream)?)/
    );
    const modelId =
      pathMatch?.[1] || "global.anthropic.claude-sonnet-4-5-20250929-v1:0";
    const endpoint = pathMatch?.[2] || "invoke-with-response-stream";
    const { newBody, metadata } = prepareBody(
      body,
      modelId,
      options.getPromptMode(),
      ["WebSearch"]
    );
    const bodyString = JSON.stringify(newBody);
    const canonicalPath = `/model/${encodeURIComponent(modelId)}/${endpoint}`;
    const signer = new SignatureV4({
      applyChecksum: true,
      credentials: {
        accessKeyId: process.env.BEDROCK_AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.BEDROCK_AWS_SECRET_ACCESS_KEY
      },
      region: BEDROCK_AWS_REGION,
      service: "bedrock",
      sha256: Sha256
    });
    const { headers } = await signer.sign({
      method: "POST",
      headers: { host: BEDROCK_HOST, "content-type": "application/json" },
      body: bodyString,
      hostname: BEDROCK_HOST,
      path: canonicalPath,
      protocol: "https:"
    });
    const requestUrl = new URL(
      `${context.req.url.split("/bedrock")[0]}/bedrock${canonicalPath}`
    );
    const request = new Request(requestUrl, {
      method: "POST",
      body: bodyString,
      headers
    });
    const response = await proxyTo(request, {
      target: `https://${BEDROCK_HOST}`,
      prefix: "/bedrock",
      stripPrefix: true,
      request: {
        excludeHeaders: Object.keys(headers),
        addHeaders: headers
      }
    }).catch((error) => {
      console.error("Failed to proxy bedrock request", {
        url: context.req.url,
        error
      });
      Sentry5.captureException(error, {
        tags: { name: "proxy-bedrock-request", url: context.req.url }
      });
      throw new Error(`Failed to proxy Bedrock request ${context.req.url}.`, {
        cause: error
      });
    });
    if (!response.ok || !response.body) {
      const { error, requestId } = await parseErrorResponse(response);
      Sentry5.captureException(error, {
        tags: { name: "bedrock-error-response", url: context.req.url },
        extra: {
          requestId,
          userId: options.getUserId(),
          model: newBody?.model || "unknown",
          projectId: options.getProjectId(),
          messageId: options.getMessageId()
        }
      });
      return response;
    }
    const parser = new BedrockMessageParser();
    const sendUsageEvent = setupUsageTracking(
      parser,
      options.onUsage,
      context,
      metadata
    );
    const stream = response.body.pipeThrough(parser);
    const clientStream = pipeStreamWithUsageTracking(stream, sendUsageEvent);
    return new Response(clientStream, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers
    });
  };
}

// ../../node_modules/.pnpm/hono@4.9.1/node_modules/hono/dist/helper/proxy/index.js
var hopByHopHeaders = [
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailers",
  "transfer-encoding"
];
var buildRequestInitFromRequest = (request) => {
  if (!request) {
    return {};
  }
  const headers = new Headers(request.headers);
  hopByHopHeaders.forEach((header) => {
    headers.delete(header);
  });
  return {
    method: request.method,
    body: request.body,
    duplex: request.body ? "half" : void 0,
    headers,
    signal: request.signal
  };
};
var preprocessRequestInit = (requestInit) => {
  if (
    !requestInit.headers ||
    Array.isArray(requestInit.headers) ||
    requestInit.headers instanceof Headers
  ) {
    return requestInit;
  }
  const headers = new Headers();
  for (const [key, value] of Object.entries(requestInit.headers)) {
    if (value == null) {
      headers.delete(key);
    } else {
      headers.set(key, value);
    }
  }
  requestInit.headers = headers;
  return requestInit;
};
var proxy = async (input, proxyInit) => {
  const { raw: raw2, ...requestInit } =
    proxyInit instanceof Request ? { raw: proxyInit } : proxyInit ?? {};
  const req = new Request(input, {
    ...buildRequestInitFromRequest(raw2),
    ...preprocessRequestInit(requestInit)
  });
  req.headers.delete("accept-encoding");
  const res = await fetch(req);
  const resHeaders = new Headers(res.headers);
  hopByHopHeaders.forEach((header) => {
    resHeaders.delete(header);
  });
  if (resHeaders.has("content-encoding")) {
    resHeaders.delete("content-encoding");
    resHeaders.delete("content-length");
  }
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: resHeaders
  });
};

// src/routes/npm-registry.ts
function npmRegistryRoutes(getOptions) {
  return async function route(context) {
    const options = getOptions();
    const scope =
      context.req.param("scope") || context.req.param("package").split("/")[0];
    const { pathname, headers, error } = await resolveRegistry(scope, options);
    if (error) {
      return context.json({ error: error.text }, error.status);
    }
    const target = new URL(
      `${context.req.path.replace("/npm-registry", pathname)}`,
      options.registryUrl
    );
    return proxy(target, {
      headers: {
        ...context.req.header(),
        ...headers
      }
    });
  };
}
async function resolveRegistry(scope, options) {
  if (!options.hasPrivateRegistries || options.activeOrganizationId == null) {
    return { pathname: "" };
  }
  if (!scope || scope[0] !== "@") {
    return { pathname: "" };
  }
  if (!options.accessToken) {
    return {
      error: { text: "Access token required", status: 401 }
    };
  }
  try {
    const { registries } = await fetchRegistryTokens(
      options.accessToken,
      options.activeOrganizationId
    );
    let scopedTokens = Object.values(registries?.tokens || {}).find(
      ({ scopes }) =>
        scopes
          ?.split(",")
          .map((s) => s.trim())
          .includes(scope)
    );
    if (!scopedTokens) {
      const defaultRegistryTokens =
        registries?.tokens?.[registries?.defaultCustomRegistryUrl || ""];
      if (defaultRegistryTokens && defaultRegistryTokens.scopes == null) {
        scopedTokens = defaultRegistryTokens;
      }
    }
    if (!scopedTokens) {
      return { pathname: "" };
    }
    if (!scopedTokens.registryHash || !scopedTokens.token) {
      return { pathname: "" };
    }
    return {
      pathname: `/p/${scopedTokens.registryHash}`,
      headers: { Authorization: `Bearer ${scopedTokens.token}` }
    };
  } catch (error) {
    sendEventInternal(
      AnalyticsTrackEvent.ClaudeCodeNpmRegistryTokenFailure,
      { error },
      options.requestStore
    );
    return { pathname: "" };
  }
}

// src/app.ts
var EXCLUDE_BOLT_PROXY_HEADERS = ["x-bolt-data"];
function createApp() {
  const app2 = new Hono2();
  const requestStore = new RequestStore();
  if (process.env.NODE_ENV === "production") {
    app2.use("*", sentryMiddleware(requestStore));
  }
  const CLAUDE_CODE_SERVER_URL =
    process.env.CLAUDE_CODE_SERVER_URL ?? "http://localhost:9091";
  const BOLT_CLAUDE_SERVER_JWT_SECRET =
    process.env.BOLT_CLAUDE_SERVER_JWT_SECRET;
  const BOLT_SERVER_URL =
    process.env.BOLT_SERVER_URL ?? "http://localhost:5173";
  const NPM_REGISTRY_URL =
    process.env.NPM_REGISTRY_URL ?? "https://nr.staticblitz.com";
  app2.use("*", cors());
  app2.get("/health", async (context) => {
    return context.json({
      message: "Claude Code Proxy is running",
      environment: process.env.BOLT_ENV || "development"
    });
  });
  app2.all(
    "/anthropic/*",
    ipRestriction(getConnInfo, {
      allowList: internalIpallowList
    }),
    anthropicRoute(getAnthropicRouteOptions(requestStore))
  );
  app2.all(
    "/bedrock/*",
    ipRestriction(getConnInfo, {
      allowList: internalIpallowList
    }),
    bedrockRoute(getAnthropicRouteOptions(requestStore))
  );
  app2.all(
    "/bolt/*",
    ipRestriction(getConnInfo, {
      allowList: internalIpallowList
    }),
    async (context) => {
      const accessToken = requestStore.getBoltAccessToken();
      const traceId = requestStore.getTraceId();
      const addHeaders = {};
      if (accessToken) {
        addHeaders.authorization = `Bearer ${accessToken}`;
      } else {
        console.warn("No access token found for Bolt proxy request");
      }
      if (traceId) {
        addHeaders["X-Bolt-Trace-Id"] = traceId;
      }
      try {
        return await proxyTo(context.req.raw, {
          prefix: "/bolt",
          stripPrefix: true,
          target: BOLT_SERVER_URL,
          request: {
            excludeHeaders: ALLOW_AUTH_EXCLUDE_REQUEST_HEADERS,
            addHeaders
          }
        });
      } catch (error) {
        Sentry6.captureException(error, {
          tags: {
            name: "proxy-bolt-request",
            url: context.req.url
          }
        });
        throw new Error(`Failed to proxy Bolt request ${context.req.url}.`, {
          cause: error
        });
      }
    }
  );
  const npmHandler = npmRegistryRoutes(() => ({
    registryUrl: NPM_REGISTRY_URL,
    requestStore,
    hasPrivateRegistries:
      requestStore.getFeatureFlags()?.privateRegistries === true,
    activeOrganizationId: requestStore.getActiveOrganizationId(),
    accessToken: requestStore.getBoltAccessToken()
  }));
  app2.get("/npm-registry/:package", npmHandler);
  app2.get("/npm-registry/:scope/:package/-/:filename.tgz", npmHandler);
  app2.get("/npm-registry/:package/-/:filename.tgz", npmHandler);
  app2.all(
    "*",
    jwt({
      secret: BOLT_CLAUDE_SERVER_JWT_SECRET,
      alg: "HS256"
    }),
    async (context) => {
      if (requestStore.isActive() && process.env.NODE_ENV === "production") {
        return context.redirect(context.req.url);
      }
      requestStore.setRequest(context.req.raw.clone());
      try {
        const response = await proxyTo(context.req.raw, {
          target: CLAUDE_CODE_SERVER_URL,
          request: {
            excludeHeaders: [
              ...EXCLUDE_BOLT_PROXY_HEADERS,
              ...ALLOW_AUTH_EXCLUDE_REQUEST_HEADERS
            ]
          }
        });
        const traceId = requestStore.getTraceId();
        if (traceId) {
          response.headers.set("X-Bolt-Trace-Id", traceId);
        }
        return response;
      } catch (error) {
        Sentry6.captureException(error, {
          tags: {
            name: "proxy-claude-code-server-request",
            url: context.req.url
          }
        });
        throw new Error(
          `Failed to proxy Claude Code Server request ${context.req.url}.`,
          { cause: error }
        );
      }
    }
  );
  return app2;
}

// src/index.cloudrun.ts
var app = createApp();
serve(
  {
    fetch: app.fetch,
    port: 9092
  },
  (info) => {
    console.info(`Claude Code Proxy running on ${info.port}`);
  }
);
