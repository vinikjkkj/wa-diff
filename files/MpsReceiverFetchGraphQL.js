__d(
  "MpsReceiverFetchGraphQL",
  [
    "DeidentifiedGraphQLFetch",
    "MAWMediaReceiverFetchDeidentifiedRelayEnvironment",
    "MAWQplProxy",
    "MAWXMAReceiverFetchDeidentifiedRelayEnvironment",
    "MessagingWebACSGraphQLTokenStore",
    "MpsErrors",
    "MpsReceiverFetchGraphQLStickerQuery.graphql",
    "MpsReceiverFetchGraphQLXMAFallbackQuery.graphql",
    "MpsReceiverFetchGraphQLXMAQuery.graphql",
    "OhaiWebClient",
    "OhaiWebPublicKeyConfig",
    "WATimeUtils",
    "WmiErrorReport",
    "createWorkerQuery",
    "getErrorSafe",
    "qpl",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = r("OhaiWebClient").initWithFetcher(f),
      d = o(
        "MessagingWebACSGraphQLTokenStore",
      ).createMessagingWebAcsTokenStoreCache(r("createWorkerQuery")),
      m = r("qpl")._(1056839724, "1570");
    function p() {
      return c.getConfig();
    }
    function _() {
      return Promise.all([
        d(
          o("MAWMediaReceiverFetchDeidentifiedRelayEnvironment")
            .MAWMediaReceiverFetchDeidentifiedRelayEnvironmentConfig
            .acsProjectName,
        ).then(function (e) {
          return e.prewarm();
        }),
        d(
          o("MAWXMAReceiverFetchDeidentifiedRelayEnvironment")
            .MAWXMAReceiverFetchDeidentifiedRelayEnvironmentConfig
            .acsProjectName,
        ).then(function (e) {
          return e.prewarm();
        }),
      ]).then(function () {});
    }
    async function f() {
      var e = await r("createWorkerQuery")(
        o("OhaiWebPublicKeyConfig").ohaiWebPublicKeyConfigQuery,
        {},
      );
      return o(
        "OhaiWebPublicKeyConfig",
      ).buildValidOhaiPublicKeyConfigFromQueryData(
        e,
        "maw_ohai_infra",
        "MPS receiver fetch: OHAI public key config response is unavailable",
      );
    }
    async function g(e, t, n, r) {
      var a,
        i = o("relay-runtime").getRequest(e).params;
      if (i.operationKind !== "query")
        throw o("MpsErrors").MpsErrors.error(
          "invariant",
          "createReceiverFetchQuery: Expected query operation",
        );
      var l = await o(
          "DeidentifiedGraphQLFetch",
        ).fetchDeidentifiedGraphQLWithTypedData(
          i,
          t,
          babelHelpers.extends({}, n, {
            fbApiCallerClass: "MpsReceiverFetchCache",
            fetchRetryLogger: r,
            getACSTokenStore: function () {
              return d(n.acsProjectName);
            },
            getPublicKeyConfig: p,
          }),
        ),
        s = Array.isArray(l) ? ((a = l[0]) == null ? void 0 : a.data) : l.data;
      if (s != null) return s;
    }
    function h(e) {
      var t, n, r;
      try {
        r = JSON.parse(e);
      } catch (e) {
        return (
          o("WmiErrorReport").reportWmiError(
            o("MpsErrors").MpsErrors.classify(
              e,
              "xma_content_ref",
              "receiver_fetch_malformed",
            ),
            { loggerProject: "maw_receiver_fetch" },
          ),
          null
        );
      }
      return JSON.stringify(
        (t = (n = r) == null ? void 0 : n.fetch_params) != null ? t : r,
      );
    }
    function y(e) {
      if (e != null) {
        var t = e;
        return {
          onRetry: function (n, a) {
            var e,
              i = "ohai_retry_" + n;
            o("MAWQplProxy").sendQplPointThroughBridge(
              m,
              i,
              {
                annotations: {
                  string:
                    ((e = {}),
                    (e[i + "_error"] = r("getErrorSafe")(a).message),
                    e),
                },
                instanceKey: t,
              },
              !0,
            );
          },
          onRetryComplete: function (n) {
            o("MAWQplProxy").sendQPLIntAnnotationThroughBridge(
              m,
              "ohai_retry_count",
              n,
              t,
            );
          },
        };
      }
    }
    async function C(t, r) {
      var a = h(t);
      if (a == null) return null;
      var i = await g(
          e !== void 0 ? e : (e = n("MpsReceiverFetchGraphQLXMAQuery.graphql")),
          { input: { fetch_params: a } },
          o("MAWXMAReceiverFetchDeidentifiedRelayEnvironment")
            .MAWXMAReceiverFetchDeidentifiedRelayEnvironmentConfig,
          y(r),
        ),
        l = i == null ? void 0 : i.msgr_xma_receiver_fetch_deidentified,
        s = l == null ? void 0 : l.xma_dataclass;
      if (s == null || s === "") {
        var u;
        return {
          errorCode:
            (u = l == null ? void 0 : l.error_code) != null ? u : "FALLBACK",
          type: "error",
        };
      }
      return { rawData: { xmaDataclass: s }, type: "data" };
    }
    function b(e) {
      var t = e.trim();
      return t === ""
        ? null
        : t.startsWith("/")
          ? "https://facebook.com" + t
          : t;
    }
    async function v(e) {
      var t,
        r = b(e);
      if (r == null) return null;
      var a = await g(
          s !== void 0
            ? s
            : (s = n("MpsReceiverFetchGraphQLXMAFallbackQuery.graphql")),
          { input: { fallback_url: r } },
          o("MAWXMAReceiverFetchDeidentifiedRelayEnvironment")
            .MAWXMAReceiverFetchDeidentifiedRelayEnvironmentConfig,
        ),
        i = a == null ? void 0 : a.msgr_xma_fallback_deidentified,
        l = i == null ? void 0 : i.new_cdn_url;
      return l != null && l !== ""
        ? { newCdnUrl: l, type: "url" }
        : {
            errorCode:
              (t = i == null ? void 0 : i.error_code) != null ? t : "FALLBACK",
            type: "error",
          };
    }
    async function S(e) {
      var t = await g(
          u !== void 0
            ? u
            : (u = n("MpsReceiverFetchGraphQLStickerQuery.graphql")),
          { receiverFetchId: e },
          o("MAWMediaReceiverFetchDeidentifiedRelayEnvironment")
            .MAWMediaReceiverFetchDeidentifiedRelayEnvironmentConfig,
        ),
        r = t == null ? void 0 : t.media_receiver_fetch_deidentified,
        a = r == null ? void 0 : r.receiver_fetch_id,
        i = r == null ? void 0 : r.cdn_url,
        l = r == null ? void 0 : r.expiration_timestamp_ms,
        s = r == null ? void 0 : r.mime_type,
        c = r == null ? void 0 : r.width,
        d = r == null ? void 0 : r.height;
      return a == null ||
        i == null ||
        l == null ||
        s == null ||
        c == null ||
        d == null
        ? null
        : {
            rawData: {
              mimetype: s,
              previewHeight: d,
              previewUrl: i,
              previewUrlExpirationTimestampMs: o(
                "WATimeUtils",
              ).castToMillisTime(Number(l)),
              previewWidth: c,
            },
            receiverFetchId: a,
          };
    }
    ((l.prewarmMpsReceiverFetchACSTokenCaches = _),
      (l.fetchXMAReceiverFetchInfoFromGraphQL = C),
      (l.normalizeXMAFallbackUrl = b),
      (l.fetchXMAFallbackMediaFromGraphQL = v),
      (l.fetchStickerReceiverFetchInfoFromGraphQL = S));
  },
  98,
);
