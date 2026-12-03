__d(
  "WAWebRequestHatchConnectors",
  [
    "WAAbortError",
    "WALogger",
    "WAWebHatchApiKeyGating",
    "WAWebHatchBoundChatDecoder",
    "WAWebHatchConnectInfoDecoder",
    "WAWebHatchConnectorAccountsDecoder",
    "WAWebHatchConnectorPermissionsDecoder",
    "WAWebHatchConnectorsEligibility",
    "WAWebHatchConnectorsHomepageDecoder",
    "WAWebHatchConnectorsListDecoder",
    "WAWebHatchConnectorsSnapshot",
    "WAWebHatchFoaAccountsDecoder",
    "WAWebHatchGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchPermissionConnectorsDecoder",
    "WAWebHatchVmConnection",
    "WAWebODS",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 3e4,
      d = 3e3,
      m = 50,
      p = 5,
      _ = 0;
    async function f(e) {
      var t = ++_,
        n = A(),
        r = o("WAWebHatchApiKeyGating").getHatchDeclaredConnectActions(),
        a = await x(
          function (e) {
            return e.connectors(r, { timeoutMs: c });
          },
          "catalog",
          e,
        ),
        i = o("WAWebHatchConnectorsListDecoder").decodeHatchConnectorsList(a);
      if (i == null) throw M("malformed_catalog", a);
      var l =
        r.length === 0 &&
        o("WAWebHatchGating").getHatchSupportedConnectActions().length > 0
          ? i.filter(function (e) {
              return e.state === "connected";
            })
          : i;
      return (w(t, n, l), l);
    }
    async function g(e, t) {
      var n = await Promise.all([
          x(
            function (e) {
              return e.connectorsHomepage(
                o("WAWebHatchConnectorsEligibility")
                  .HATCH_HOMEPAGE_PREVIEW_LIMIT,
                { timeoutMs: c },
              );
            },
            "homepage",
            e,
          ),
          t != null ? t : f(e),
        ]),
        r = n[0],
        a = n[1],
        i = o(
          "WAWebHatchConnectorsHomepageDecoder",
        ).decodeHatchConnectorsHomepage(r);
      if (i == null) throw M("malformed_homepage", r);
      return babelHelpers.extends({}, i, {
        featured: o(
          "WAWebHatchConnectorsEligibility",
        ).listHatchConnectorsInCatalog(i.featured, a),
        categories: i.categories.map(function (e) {
          return babelHelpers.extends({}, e, {
            connectors: o(
              "WAWebHatchConnectorsEligibility",
            ).listHatchConnectorsInCatalog(e.connectors, a),
          });
        }),
      });
    }
    async function h(e, t) {
      return C(
        function (e, t) {
          return e.connectedConnectors(m, t, { timeoutMs: c });
        },
        "connected_catalog",
        e,
        t,
      );
    }
    async function y(e, t, n) {
      return C(
        function (t, n) {
          return t.categoryConnectors(e, m, n, { timeoutMs: c });
        },
        "category_catalog",
        t,
        n,
      );
    }
    async function C(e, t, n, r) {
      var a = await Promise.all([
          b(e, t, null, [], p, n),
          r != null ? r : f(n),
        ]),
        i = a[0],
        l = a[1];
      return o("WAWebHatchConnectorsEligibility").listHatchConnectorsInCatalog(
        i,
        l,
      );
    }
    async function b(e, t, n, r, a, i) {
      var l = await x(
          function (t) {
            return e(t, n);
          },
          t,
          i,
        ),
        s = o("WAWebHatchConnectorsListDecoder").decodeHatchConnectorsPage(l);
      if (s == null) throw M("malformed_" + t, l);
      var u = n == null ? r : [].concat(r, [n]),
        c = s.nextCursor;
      return c == null || a <= 1 || u.includes(c)
        ? s.connectors
        : [].concat(s.connectors, await b(e, t, c, u, a - 1, i));
    }
    async function v(e) {
      var t = ++_,
        n = A(),
        r = await Promise.allSettled([
          x(
            function (e) {
              return e.settingsConnectors({ timeoutMs: c });
            },
            "settings_catalog",
            e,
          ),
          x(
            function (e) {
              return e.permissions({ timeoutMs: c });
            },
            "sentinel_permissions",
            e,
          ),
        ]),
        a = r[0],
        i = r[1];
      if (a.status === "rejected") throw a.reason;
      var l = o("WAWebHatchConnectorsListDecoder").decodeHatchConnectorsList(
        a.value,
      );
      if (l == null) throw M("malformed_settings_catalog", a.value);
      if ((w(t, n, l), i.status === "rejected")) throw i.reason;
      return o(
        "WAWebHatchConnectorsEligibility",
      ).listHatchPermissionsConnectors(
        l,
        o(
          "WAWebHatchPermissionConnectorsDecoder",
        ).decodeHatchPermissionConnectors(i.value),
      );
    }
    async function S(e, t) {
      var n = await x(
          function (t) {
            return t.connectorPermissions(e, { timeoutMs: c });
          },
          "permissions",
          t,
        ),
        r = o(
          "WAWebHatchConnectorPermissionsDecoder",
        ).decodeHatchConnectorPermissions(n);
      if (r == null) throw M("malformed_permissions", n);
      return r;
    }
    async function R(e, t) {
      var n = await P("connect_info", t),
        r = await I(n),
        a = await $(
          n,
          function (t) {
            return t.connectorConnectInfo(e, r, { timeoutMs: c });
          },
          "connect_info",
        ),
        i = o("WAWebHatchConnectInfoDecoder").decodeHatchConnectInfo(a);
      if (i == null) throw M("malformed_connect_info", null);
      return babelHelpers.extends({}, i, { action: F(i.action) });
    }
    async function L(e, t) {
      return (await R(e, t)).action;
    }
    async function E(e, t) {
      var n = await x(
          function (t) {
            return t.foaAccounts(e, { timeoutMs: c });
          },
          "foa_accounts",
          t,
        ),
        r = o("WAWebHatchFoaAccountsDecoder").decodeHatchFoaAccounts(n, e);
      if (r == null) throw M("malformed_foa_accounts", null);
      return r;
    }
    async function k(e) {
      var t;
      try {
        t = await P("chats", e);
      } catch (e) {
        return D(e);
      }
      return I(t);
    }
    async function I(e) {
      try {
        var t = await $(
            e,
            function (e) {
              return e.chats({ timeoutMs: d });
            },
            "chats",
          ),
          n = o("WAWebHatchBoundChatDecoder").decodeHatchBoundChat(
            t,
            "whatsapp",
          );
        if (n == null) throw M("malformed_chats", null);
        return n.chatId;
      } catch (e) {
        return D(e);
      }
    }
    async function T(e, t) {
      var n = await x(
          function (t) {
            return t.connectorAccounts(e, { timeoutMs: c });
          },
          "accounts",
          t,
        ),
        r = o(
          "WAWebHatchConnectorAccountsDecoder",
        ).decodeHatchConnectorAccounts(n);
      if (r == null) throw M("malformed_accounts", null);
      return r;
    }
    function D(t) {
      if (t instanceof o("WAAbortError").AbortError) throw t;
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connectors: session lookup failed, confirmation goes to the primary chat",
              ])),
          )
          .sendLogs("hatch-connectors-session-lookup-failed"),
        null
      );
    }
    async function x(e, t, n) {
      return $(await P(t, n), e, t);
    }
    async function $(e, t, n) {
      r("WAWebODS").incr("web.hatch.connectors.vm_read.attempt");
      var o = await t(e);
      if ((o.kind === "Failure" && (o = await t(e)), o.kind !== "Ok"))
        throw (
          r("WAWebODS").incr("web.hatch.connectors.vm_read.failure"),
          M(n + "_" + o.kind.toLowerCase(), o, N(n, o))
        );
      return (
        r("WAWebODS").incr("web.hatch.connectors.vm_read.success"),
        o.value
      );
    }
    async function P(e, t) {
      var n,
        a = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          t != null ? t : new AbortController().signal,
        );
      if ((t == null ? void 0 : t.aborted) === !0)
        throw new (o("WAAbortError").AbortError)();
      if (a.kind === "ready") return a.api;
      throw (
        r("WAWebODS").incr("web.hatch.connectors.vm_read.no_session"),
        M(
          e + "_no_session",
          a,
          "call=" +
            e +
            " connection_reason=" +
            a.failure +
            " connection_cause=" +
            ((n = a.cause) != null ? n : "unknown"),
        )
      );
    }
    function N(e, t) {
      if (t.kind === "Failure") {
        var n;
        return (
          "call=" +
          e +
          " transport_reason=" +
          ((n = t.reason) != null ? n : "unknown")
        );
      }
      if (t.kind !== "Rejected") return null;
      var r = t.errorCode,
        o = t.statusCode,
        a = r === "not_found" ? "not_found" : r === void 0 ? "none" : "other",
        i =
          o != null && Number.isInteger(o) && o >= 100 && o <= 599
            ? String(o)
            : "unknown";
      return "call=" + e + " status=" + i + " code=" + a;
    }
    function M(e, t, n) {
      var a =
        n == null
          ? o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connectors: VM read failed reason=",
                  "",
                ])),
              e,
            )
          : o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connectors: VM read failed reason=",
                  " ",
                  "",
                ])),
              e,
              n,
            );
      return (
        a.devConsole(t),
        n != null &&
          a.catching(r("err")("hatch connectors read failed: %s %s", e, n)),
        a.sendLogs("hatch-connectors-read-failed"),
        r("err")("hatch connectors read failed: %s", e)
      );
    }
    function w(e, t, n) {
      e === _ && t === A() && r("WAWebHatchConnectorsSnapshot").replace(n);
    }
    function A() {
      var e, t;
      return (e =
        (t = r("WAWebHatchLinkedStatusManager").getLinkedStatus()) == null
          ? void 0
          : t.channelFbid) != null
        ? e
        : null;
    }
    function F(e) {
      if (e.kind === "unsupported") return e;
      var t = o("WAWebHatchApiKeyGating").getHatchDeclaredConnectActions();
      return o("WAWebHatchGating").getHatchSupportedConnectActions().length ===
        0 || t.includes(e.kind)
        ? e
        : { kind: "unsupported", wireType: e.kind };
    }
    ((l.CONNECTORS_TIMEOUT_MS = c),
      (l.requestHatchConnectors = f),
      (l.requestHatchConnectorsHomepage = g),
      (l.requestHatchConnectedConnectors = h),
      (l.requestHatchCategoryConnectors = y),
      (l.requestHatchPermissionsConnectors = v),
      (l.requestHatchConnectorPermissions = S),
      (l.requestHatchConnectInfo = R),
      (l.requestHatchConnectAction = L),
      (l.requestHatchFoaAccounts = E),
      (l.requestHatchWhatsAppSessionId = k),
      (l.readHatchWhatsAppSessionId = I),
      (l.requestHatchConnectorAccounts = T));
  },
  98,
);
