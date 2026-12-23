__d(
  "WAWebRequestHatchConnectors",
  [
    "WAAbortError",
    "WALogger",
    "WAWebHatchApiKeyGating",
    "WAWebHatchBoundChatDecoder",
    "WAWebHatchConnectInfoDecoder",
    "WAWebHatchConnectorAccountsDecoder",
    "WAWebHatchConnectorFileDecoder",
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
      m = 404,
      p = 50,
      _ = 5,
      f = 0;
    async function g(e) {
      var t = ++f,
        n = W(),
        r = o("WAWebHatchApiKeyGating").getHatchDeclaredConnectActions(),
        a = await P(
          function (e) {
            return e.connectors(r, { timeoutMs: c });
          },
          "catalog",
          e,
        ),
        i = o("WAWebHatchConnectorsListDecoder").decodeHatchConnectorsList(a);
      if (i == null) throw O("malformed_catalog", a);
      var l =
        r.length === 0 &&
        o("WAWebHatchGating").getHatchSupportedConnectActions().length > 0
          ? i.filter(function (e) {
              return e.state === "connected";
            })
          : i;
      return (B(t, n, l), l);
    }
    async function h(e, t) {
      var n = await Promise.all([
          P(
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
          t != null ? t : g(e),
        ]),
        r = n[0],
        a = n[1],
        i = o(
          "WAWebHatchConnectorsHomepageDecoder",
        ).decodeHatchConnectorsHomepage(r);
      if (i == null) throw O("malformed_homepage", r);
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
    async function y(e, t) {
      return b(
        function (e, t) {
          return e.connectedConnectors(p, t, { timeoutMs: c });
        },
        "connected_catalog",
        e,
        t,
      );
    }
    async function C(e, t, n) {
      return b(
        function (t, n) {
          return t.categoryConnectors(e, p, n, { timeoutMs: c });
        },
        "category_catalog",
        t,
        n,
      );
    }
    async function b(e, t, n, r) {
      var a = await Promise.all([
          v(e, t, null, [], _, n),
          r != null ? r : g(n),
        ]),
        i = a[0],
        l = a[1];
      return o("WAWebHatchConnectorsEligibility").listHatchConnectorsInCatalog(
        i,
        l,
      );
    }
    async function v(e, t, n, r, a, i) {
      var l = await P(
          function (t) {
            return e(t, n);
          },
          t,
          i,
        ),
        s = o("WAWebHatchConnectorsListDecoder").decodeHatchConnectorsPage(l);
      if (s == null) throw O("malformed_" + t, l);
      var u = n == null ? r : [].concat(r, [n]),
        c = s.nextCursor;
      return c == null || a <= 1 || u.includes(c)
        ? s.connectors
        : [].concat(s.connectors, await v(e, t, c, u, a - 1, i));
    }
    async function S(e) {
      var t = ++f,
        n = W(),
        r = await Promise.allSettled([
          P(
            function (e) {
              return e.settingsConnectors({ timeoutMs: c });
            },
            "settings_catalog",
            e,
          ),
          P(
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
      if (l == null) throw O("malformed_settings_catalog", a.value);
      if ((B(t, n, l), i.status === "rejected")) throw i.reason;
      return o(
        "WAWebHatchConnectorsEligibility",
      ).listHatchPermissionsConnectors(
        l,
        o(
          "WAWebHatchPermissionConnectorsDecoder",
        ).decodeHatchPermissionConnectors(i.value),
      );
    }
    async function R(e, t) {
      var n = await P(
          function (t) {
            return t.connectorPermissions(e, { timeoutMs: c });
          },
          "permissions",
          t,
        ),
        r = o(
          "WAWebHatchConnectorPermissionsDecoder",
        ).decodeHatchConnectorPermissions(n);
      if (r == null) throw O("malformed_permissions", n);
      return r;
    }
    async function L(e, t, n) {
      var a = await A("connector", n),
        i = await M(a, function (t) {
          return t.connector(e.id, {
            responseShape: "flat-or-envelope",
            timeoutMs: c,
          });
        });
      return i.kind === "Rejected" &&
        (i.statusCode === m || i.errorCode === "not_found")
        ? (r("WAWebODS").incr("web.hatch.connectors.vm_read.success"),
          { kind: "not_found" })
        : babelHelpers.extends(
            { kind: "loaded" },
            o("WAWebHatchConnectorFileDecoder").decodeHatchConnectorFile(
              w(i, "connector"),
              e.filePath,
              t,
            ),
          );
    }
    async function E(e, t) {
      var n = await A("connect_info", t),
        r = await D(n),
        a = await N(
          n,
          function (t) {
            return t.connectorConnectInfo(e, r, { timeoutMs: c });
          },
          "connect_info",
        ),
        i = o("WAWebHatchConnectInfoDecoder").decodeHatchConnectInfo(a);
      if (i == null) throw O("malformed_connect_info", null);
      return babelHelpers.extends({}, i, { action: q(i.action) });
    }
    async function k(e, t) {
      return (await E(e, t)).action;
    }
    async function I(e, t) {
      var n = await P(
          function (t) {
            return t.foaAccounts(e, { timeoutMs: c });
          },
          "foa_accounts",
          t,
        ),
        r = o("WAWebHatchFoaAccountsDecoder").decodeHatchFoaAccounts(n, e);
      if (r == null) throw O("malformed_foa_accounts", null);
      return r;
    }
    async function T(e) {
      var t;
      try {
        t = await A("chats", e);
      } catch (e) {
        return $(e);
      }
      return D(t);
    }
    async function D(e) {
      try {
        var t = await N(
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
        if (n == null) throw O("malformed_chats", null);
        return n.chatId;
      } catch (e) {
        return $(e);
      }
    }
    async function x(e, t) {
      var n = await P(
          function (t) {
            return t.connectorAccounts(e, { timeoutMs: c });
          },
          "accounts",
          t,
        ),
        r = o(
          "WAWebHatchConnectorAccountsDecoder",
        ).decodeHatchConnectorAccounts(n);
      if (r == null) throw O("malformed_accounts", null);
      return r;
    }
    function $(t) {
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
    async function P(e, t, n) {
      return N(await A(t, n), e, t);
    }
    async function N(e, t, n) {
      return w(await M(e, t), n);
    }
    async function M(e, t) {
      r("WAWebODS").incr("web.hatch.connectors.vm_read.attempt");
      var n = await t(e);
      return n.kind === "Failure" ? t(e) : n;
    }
    function w(e, t) {
      if (e.kind !== "Ok")
        throw (
          r("WAWebODS").incr("web.hatch.connectors.vm_read.failure"),
          O(t + "_" + e.kind.toLowerCase(), e, F(t, e))
        );
      return (
        r("WAWebODS").incr("web.hatch.connectors.vm_read.success"),
        e.value
      );
    }
    async function A(e, t) {
      var n,
        a = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          t != null ? t : new AbortController().signal,
        );
      if ((t == null ? void 0 : t.aborted) === !0)
        throw new (o("WAAbortError").AbortError)();
      if (a.kind === "ready") return a.api;
      throw (
        r("WAWebODS").incr("web.hatch.connectors.vm_read.no_session"),
        O(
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
    function F(e, t) {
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
    function O(e, t, n) {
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
    function B(e, t, n) {
      e === f && t === W() && r("WAWebHatchConnectorsSnapshot").replace(n);
    }
    function W() {
      var e, t;
      return (e =
        (t = r("WAWebHatchLinkedStatusManager").getLinkedStatus()) == null
          ? void 0
          : t.channelFbid) != null
        ? e
        : null;
    }
    function q(e) {
      if (e.kind === "unsupported") return e;
      var t = o("WAWebHatchApiKeyGating").getHatchDeclaredConnectActions();
      return o("WAWebHatchGating").getHatchSupportedConnectActions().length ===
        0 || t.includes(e.kind)
        ? e
        : { kind: "unsupported", wireType: e.kind };
    }
    ((l.CONNECTORS_TIMEOUT_MS = c),
      (l.requestHatchConnectors = g),
      (l.requestHatchConnectorsHomepage = h),
      (l.requestHatchConnectedConnectors = y),
      (l.requestHatchCategoryConnectors = C),
      (l.requestHatchPermissionsConnectors = S),
      (l.requestHatchConnectorPermissions = R),
      (l.requestHatchConnectorFile = L),
      (l.requestHatchConnectInfo = E),
      (l.requestHatchConnectAction = k),
      (l.requestHatchFoaAccounts = I),
      (l.requestHatchWhatsAppSessionId = T),
      (l.readHatchWhatsAppSessionId = D),
      (l.requestHatchConnectorAccounts = x));
  },
  98,
);
