__d(
  "WAWebRelayEnvironment",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebBackendApi",
    "WAWebCanonicalUtils",
    "WAWebDeviceIdHeader",
    "WAWebGraphQLConstants",
    "WAWebGraphQLEmployeeRouting",
    "WAWebGraphQLFetchFailure",
    "WAWebGraphQLPersistedQueries",
    "WAWebGraphQLRemapLocale",
    "WAWebGraphQLServerError",
    "WAWebMiscGatingUtils",
    "WAWebMobilePlatforms",
    "WAWebXControllerFetchUtils",
    "WAXWhatsAppWebGraphQLControllerRouteBuilder",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("JSResourceForInteraction")("relay-runtime").__setRef(
        "WAWebRelayEnvironment",
      );
    async function c() {
      if (o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_4")) {
        var e = d();
        if (e != null) return e;
      }
      return m(await u.load());
    }
    function d() {
      var e = u.getModuleIfRequired();
      return e != null ? m(e) : null;
    }
    function m(e) {
      return {
        Environment: e.Environment,
        RecordSource: e.RecordSource,
        Store: e.Store,
        Network: e.Network,
        fetchQuery: e.fetchQuery,
        readInlineData: e.readInlineData,
        commitMutation: e.commitMutation,
      };
    }
    function p(e, t) {
      var n = e.Environment,
        r = e.Network,
        o = e.RecordSource,
        a = e.Store,
        i = t.actorID,
        l = t.environmentType,
        s = t.log,
        u = t.withAccessToken,
        c = t.xControllerAuth,
        d = function (t, n, r, o) {
          return (
            r === void 0 && (r = {}),
            u(function (e) {
              var a;
              return R({
                accessToken: e,
                environmentType: l,
                operation: t,
                signal: (a = r.metadata) == null ? void 0 : a.waAbortSignal,
                uploadables: o,
                variables: n,
                xControllerAuth: c,
              });
            })
          );
        };
      return new n(
        babelHelpers.extends({}, s != null ? { log: s } : {}, {
          network: r.create(d),
          store: new a(new o()),
          options: { actorID: i },
        }),
      );
    }
    async function _() {
      var e,
        t = r("WAXWhatsAppWebGraphQLControllerRouteBuilder")
          .buildUri({})
          .toString(),
        n = o("WAWebXControllerFetchUtils").captureXControllerRequestAuth(
          t,
          "POST",
        ),
        a = n.headers,
        i = n.params;
      return {
        endpoint: t,
        headers: babelHelpers.extends(
          {},
          a,
          o("WAWebGraphQLEmployeeRouting").getEmployeeRoutingHeaders(),
        ),
        params: babelHelpers.extends(
          {},
          i,
          ((e = {}), (e[y("whatsapp_web")] = await g()), e),
        ),
      };
    }
    async function f(e) {
      return p(await c(), {
        environmentType: "whatsapp_web",
        withAccessToken: function (t) {
          return t(null);
        },
        xControllerAuth: e,
      });
    }
    async function g() {
      var e = await o("WAWebBackendApi").frontendSendAndReceive(
        "getFullLocale",
        void 0,
      );
      return o("WAWebGraphQLRemapLocale").graphQLRemapLocale(
        e.replace("-", "_"),
        o("WAWebMiscGatingUtils").getGraphqlLocaleRemapping(),
      );
    }
    function h(e) {
      switch (e) {
        case "facebook":
          return o("WAWebGraphQLConstants").generateFacebookGraphqlEndpoint();
        case "whatsapp_www":
          return o("WAWebGraphQLEmployeeRouting").addEmployeeRoutingParam(
            o("WAWebGraphQLConstants").whatsappGraphqlEndpointWWW(),
          );
        case "whatsapp_guest":
          return o("WAWebGraphQLEmployeeRouting").addEmployeeRoutingParam(
            o("WAWebGraphQLConstants").whatsappGraphqlEndpointWWW(),
          );
        default:
          return o("WAWebGraphQLEmployeeRouting").addEmployeeRoutingParam(
            o("WAWebGraphQLConstants").whatsappGraphqlEndpointCatalog(),
          );
      }
    }
    function y(e) {
      switch (e) {
        case "facebook":
          return "locale";
        case "whatsapp_web":
          return "locale";
        case "whatsapp_www":
          return "locale";
        default:
          return "lang";
      }
    }
    function C(e) {
      var t = e.status,
        n = e.statusText;
      throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
        errors: [{ code: t, message: n }],
        httpStatus: t,
      });
    }
    function b(t) {
      try {
        return JSON.parse(t);
      } catch (r) {
        var n = t.split(`\r
`);
        if ((n[n.length - 1] === "" && n.pop(), n.length < 2)) throw r;
        try {
          return n.flatMap(function (e) {
            var t = JSON.parse(e);
            return Array.isArray(t) ? t : [t];
          });
        } catch (t) {
          throw (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[gql] Failed to parse a progressive response payload",
                  ])),
              )
              .sendLogs("graphql-progressive-response-parse-failed"),
            r
          );
        }
      }
    }
    function v(e) {
      if (!Array.isArray(e) && (e == null ? void 0 : e.errors) != null)
        throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
          errors: e.errors,
        });
    }
    async function S(e) {
      var t,
        n = e.auth,
        a = e.docId,
        i = e.signal,
        l = e.variables,
        u = n.endpoint,
        c = n.headers,
        d = n.params,
        m = { variables: JSON.stringify(l) };
      a != null && (m.doc_id = a);
      var p = await o("WAWebXControllerFetchUtils").fetchFromXController(
          u,
          babelHelpers.extends(
            {
              additionalParams: m,
              auth: { headers: c, params: d },
              method: "POST",
            },
            i != null ? { signal: i } : null,
          ),
        ),
        _ = await o("WAWebXControllerFetchUtils").extractJsonFromResponse(p);
      if (_ == null)
        throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
          errors: [{ code: 0, message: "Failed to parse GraphQL response" }],
        });
      var f = (t = _.payload) != null ? t : _;
      if (!p.ok) {
        if ((f == null ? void 0 : f.error) != null)
          throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
            errors: [f.error],
            httpStatus: p.status,
          });
        C(p);
      }
      if ((f == null ? void 0 : f.errors) != null) {
        var g = new (o("WAWebGraphQLServerError").GraphQLServerError)({
            errors: f.errors,
          }),
          h = f.errors.some(function (e) {
            return (
              e.code ===
              o("WAWebGraphQLConstants")
                .WHATSAPP_GRAPHQL_UNAUTHORIZED_ERROR_CODE
            );
          });
        throw (
          h &&
            a !==
              o("WAWebGraphQLPersistedQueries").PersistedQueries
                .WAWebCanonicalUserValidQuery &&
            !r("gkx")("26256") &&
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[canonical][gql] unauth err: ",
                    "; loggedIn=",
                    "; endpoint=",
                    "",
                  ])),
                o("WAWebGraphQLServerError").formatGraphQLServerError(g),
                o("WAWebCanonicalUtils").isCanonicalPresent(),
                u,
              )
              .sendLogs("canonical-gql-error", { sampling: 0.1 }),
          g
        );
      }
      return f;
    }
    async function R(e) {
      var t,
        n = e.accessToken,
        a = e.environmentType,
        i = e.operation,
        l = e.signal,
        s = e.uploadables,
        u = e.variables,
        c = e.xControllerAuth,
        d =
          (t = o("WAWebGraphQLPersistedQueries").PersistedQueries[i.name]) !=
          null
            ? t
            : i.id;
      if (a === "whatsapp_web")
        return S({
          auth: c != null ? c : await _(),
          docId: d,
          signal: l instanceof AbortSignal ? l : void 0,
          variables: u,
        });
      var m = {
        Accept: "application/json",
        "Content-Type": "application/json",
      };
      if (a === "facebook" && o("WAWebMobilePlatforms").isSMB()) {
        var p = o("WAWebDeviceIdHeader").getDeviceIdHeaderValue();
        p != null && (m["X-WA-Device-ID"] = p);
      }
      var f = y(a),
        R = await g();
      if (a === "whatsapp_guest" && n == null)
        throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
          errors: [
            { code: 0, message: "Missing WhatsApp guest GraphQL access token" },
          ],
        });
      var L = babelHelpers.extends(
          {
            access_token:
              n != null
                ? n
                : o("WAWebGraphQLConstants")
                    .WHATSAPP_GRAPHQL_CATALOG_ACCESS_TOKEN,
            doc_id: d,
            variables: u,
          },
          f === "lang" ? { lang: R } : { locale: R },
        ),
        E;
      if (s != null && Object.keys(s).length > 0) {
        var k;
        delete m["Content-Type"];
        var I = new FormData();
        (I.append("access_token", L.access_token),
          L.doc_id != null && I.append("doc_id", L.doc_id),
          I.append(
            "variables",
            JSON.stringify((k = L.variables) != null ? k : {}),
          ),
          L.lang != null && I.append("lang", L.lang),
          L.locale != null && I.append("locale", L.locale),
          Object.keys(s).forEach(function (e) {
            I.append(e, s[e]);
          }),
          (E = I));
      } else E = JSON.stringify(L);
      var T = h(a),
        D = await o("WAWebGraphQLFetchFailure").trackGraphQLFetchFailure(
          "request",
          function () {
            return self.fetch(T, { method: "POST", headers: m, body: E });
          },
        );
      if (!D.ok) {
        var x, $;
        try {
          $ = await D.json();
        } catch (e) {
          C(D);
        }
        if (((x = $) == null ? void 0 : x.error) != null)
          throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
            errors: [$.error],
            httpStatus: D.status,
          });
        C(D);
      }
      if (a === "facebook" && !r("justknobx")._("1636")) {
        var P = b(
          await o("WAWebGraphQLFetchFailure").trackGraphQLFetchFailure(
            "response_body",
            function () {
              return D.text();
            },
          ),
        );
        return (v(P), P);
      }
      var N = await o("WAWebGraphQLFetchFailure").trackGraphQLFetchFailure(
        "response_body",
        function () {
          return D.json();
        },
      );
      if ((N == null ? void 0 : N.errors) != null)
        throw new (o("WAWebGraphQLServerError").GraphQLServerError)({
          errors: N.errors,
        });
      return N;
    }
    var L = new Map(),
      E = new Map();
    async function k(e) {
      var t,
        n = (t = e.environmentType) != null ? t : "whatsapp_catalog",
        r = e.log;
      if (r != null) return I(e, n, r);
      var o = L.get(n);
      if (o != null) {
        var a = !1;
        if (
          (e.accessToken != null && e.accessToken !== o.accessToken && (a = !0),
          e.actorID != null && e.actorID !== o.actorID && (a = !0),
          !a)
        )
          return o.environment;
      }
      var i = await c(),
        l = T(e, i);
      return (
        L.set(n, {
          environment: l,
          accessToken: e == null ? void 0 : e.accessToken,
          actorID: e == null ? void 0 : e.actorID,
        }),
        l
      );
    }
    async function I(e, t, n) {
      var r,
        o,
        a = E.get(t);
      a == null && ((a = new WeakMap()), E.set(t, a));
      var i = babelHelpers.extends({}, e, {
          accessToken: (r = e.accessToken) != null ? r : null,
          actorID: (o = e.actorID) != null ? o : null,
          environmentType: t,
          log: n,
        }),
        l = a.get(n);
      if (
        l != null &&
        l.accessToken === i.accessToken &&
        l.actorID === i.actorID
      )
        return l.promise;
      var s = {
        accessToken: i.accessToken,
        actorID: i.actorID,
        promise: c().then(function (e) {
          return T(i, e);
        }),
      };
      a.set(n, s);
      try {
        return await s.promise;
      } catch (e) {
        throw (a.get(n) === s && a.delete(n), e);
      }
    }
    function T(e, t) {
      var n,
        r = e.accessToken;
      return p(t, {
        actorID: e.actorID,
        environmentType:
          (n = e.environmentType) != null ? n : "whatsapp_catalog",
        log: e.log,
        withAccessToken: function (t) {
          return t(r);
        },
      });
    }
    ((l.requireRelayRuntime = c),
      (l.getRelayRuntimeIfLoaded = d),
      (l.createRelayEnvironment = p),
      (l.captureXControllerGraphQLAuth = _),
      (l.createXControllerGraphQLEnvironment = f),
      (l.getEnvironment = k));
  },
  98,
);
