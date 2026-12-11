__d(
  "WAWebHatchShoppingApi",
  [
    "WALogger",
    "WALoggerUtils",
    "WATagsLogger",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
    "WAWebHatchShoppingData",
    "WAWebHatchShoppingReadOptions",
    "WAWebHatchUrl",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
    "err",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L = new WeakMap(),
      E = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    async function k(t, n, r) {
      r === void 0 && (r = t.productId);
      var a = G(t);
      return a == null ||
        !o("WAWebHatchShoppingData").isShoppingId(r) ||
        !j(t, n, "preflight")
        ? (N(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=preflight outcome=Unavailable supportedType=",
                " productUnavailable=",
                " productIdValid=",
                "",
              ])),
            a != null,
            t.unavailable,
            o("WAWebHatchShoppingData").isShoppingId(r),
          ),
          { kind: "Unavailable" })
        : D({
            seed: t,
            fence: n,
            type: a,
            path: function () {
              var e, n;
              return o("WAWebHatchVmTransport").JarvisPaths.SHOPPING(
                r,
                a,
                (e = (n = t.connector) == null ? void 0 : n.id) != null
                  ? e
                  : null,
                o("WAWebHatchShoppingReadOptions").getShoppingReadOptions(t),
              );
            },
            decode: function (n) {
              var e = o("WAWebHatchShoppingData").decodeShoppingDetails(
                o("WAWebHatchJsonReaders").readObject(n, "data"),
                t,
                r,
              );
              return e == null ? null : { details: e };
            },
          });
    }
    function I(e) {
      return (
        e.productType === "browser" &&
        (e.resultKind == null || e.resultKind === "product") &&
        e.provider == null &&
        e.connector == null
      );
    }
    async function T(e, t) {
      var n = o("WAWebHatchUrl").toHttpsUrl(e.product.productUrl);
      return !I(e) || e.unavailable || n == null
        ? { kind: "Unavailable" }
        : j(e, t, "preflight")
          ? D({
              seed: e,
              fence: t,
              type: "browser_product_details",
              path: function () {
                return o(
                  "WAWebHatchVmTransport",
                ).JarvisPaths.SHOPPING_BROWSER_DETAILS({
                  productUrl: n,
                  productName: e.product.title,
                  brand: e.product.brand === "" ? null : e.product.brand,
                });
              },
              decode: function (n) {
                if (!o("WAWebHatchJsonReaders").isObject(n)) return null;
                if (o("WAWebHatchJsonReaders").readField(n, "data") == null)
                  return o("WAWebHatchJsonReaders").readField(n, "type") ===
                    "browser_product_details" ||
                    o("WAWebHatchJsonReaders").readBool(
                      n,
                      "is_tryon_eligible",
                    ) != null
                    ? { details: null }
                    : null;
                var t = o(
                  "WAWebHatchShoppingData",
                ).decodeShoppingBrowserDetails(
                  o("WAWebHatchJsonReaders").readObject(n, "data"),
                  e,
                );
                return t == null ? null : { details: t };
              },
            })
          : (N(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=preflight outcome=Unavailable supportedType=true",
                ])),
            ),
            { kind: "Unavailable" });
    }
    async function D(e) {
      var t = e.decode,
        n = e.fence,
        a = e.path,
        i = e.seed,
        l = e.type;
      if (!Q(n))
        return (
          N(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=preflight outcome=Stale",
              ])),
          ),
          { kind: "Stale" }
        );
      var s = "connect";
      try {
        N(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-shopping-details: stage=connect type=",
              "",
            ])),
          l,
        );
        var C = await o("WAWebHatchVmConnection").connectHatchVmApi();
        if (!Q(n) || !j(i, n, "after-connect"))
          return (
            N(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-connect outcome=Stale",
                ])),
            ),
            { kind: "Stale" }
          );
        if (C == null)
          return (
            N(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-connect outcome=ReadFailed noSession=true",
                ])),
            ),
            { kind: "ReadFailed" }
          );
        ((s = "request"),
          N(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=get type=",
                "",
              ])),
            l,
          ));
        var b = await C.request("GET", a(), {
          timeoutMs: 6e4,
          responseShape:
            l === "browser_product_details"
              ? "flat-or-envelope"
              : "service-default",
        });
        if ((P(b), !Q(n) || !j(i, n, "after-response")))
          return (
            N(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-response outcome=Stale",
                ])),
            ),
            { kind: "Stale" }
          );
        if (b.kind !== "Ok") {
          var v = x({ call: b, seed: i, type: l });
          return v == null
            ? { kind: "Failed", call: b }
            : { kind: "Failed", call: b, unavailableReason: v };
        }
        s = "decode";
        var S = o("WAWebHatchJsonReaders").readField(b.value, "type"),
          R =
            S == null ||
            S === l ||
            (l === "browser_product_details" && S === "product_details")
              ? t(b.value)
              : null;
        return (
          N(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=decode outcome=",
                "",
              ])),
            R == null ? "ReadFailed" : "Ok",
          ),
          R == null
            ? { kind: "ReadFailed" }
            : { kind: "Ok", details: R.details }
        );
      } catch (e) {
        if (
          (N(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=read outcome=ReadFailed exception=true",
              ])),
          ),
          l === "browser_product_details")
        ) {
          var L = $(e);
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: browser detail read failed stage=",
                  " category=",
                  "",
                ])),
              s,
              L,
            )
            .catching(r("err")("Browser shopping detail %s failed (%s)", s, L))
            .sendLogs("hatch-shopping-browser-detail-read-failed");
        } else
          o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: detail read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-shopping-detail-read-failed");
        return { kind: "ReadFailed" };
      }
    }
    function x(e) {
      var t = e.call,
        n = e.seed,
        r = e.type;
      return t.kind !== "Rejected"
        ? null
        : r === "listing_details" &&
            t.errorCode === "shopping_listing_not_found"
          ? "ListingUnavailable"
          : r === "product_details" &&
              n.connector != null &&
              (t.errorCode === "connector_not_connected" ||
                (t.errorCode == null && t.statusCode === 409))
            ? "ConnectorDisconnected"
            : null;
    }
    function $(e) {
      return (function (t) {
        return e instanceof TypeError
          ? "TypeError"
          : e instanceof URIError
            ? "URIError"
            : e instanceof RangeError
              ? "RangeError"
              : e instanceof SyntaxError
                ? "SyntaxError"
                : e instanceof Error
                  ? "Error"
                  : "NonError";
      })(!0);
    }
    function P(e) {
      var t = e.kind === "Rejected" ? e.statusCode : null;
      N(
        C ||
          (C = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-shopping-details: stage=response result=",
            " httpStatus=",
            "",
          ])),
        e.kind,
        t != null ? t : "not-reported",
      );
    }
    function N(e) {
      if (r("gkx")("16539")) {
        for (
          var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1;
          a < t;
          a++
        )
          n[a - 1] = arguments[a];
        o("WATagsLogger")
          .getWaLoggerAdditionalOptions({
            level: "DEV",
            template: e,
            expressions: n,
            logString: o("WALoggerUtils").rebuildTemplate(e, n),
          })
          .devConsole();
      }
    }
    function M(e) {
      return (e.isThread !== !0 || e.sessionId != null) && w(e.sessionId);
    }
    function w(e) {
      return e == null || E.test(e);
    }
    function A(e) {
      return W(e) != null;
    }
    async function F(e, t) {
      var n,
        r,
        o = W(e),
        a = t.sourceKey;
      if (o == null || a == null || !M(t) || !K(t))
        return { kind: "Unavailable" };
      if (!Q(t)) return { kind: "Stale" };
      var i = JSON.stringify([
          t.accountKey,
          t.vmKey,
          t.sessionId,
          t.accountGeneration,
          (n = e.seed.connector) == null ? void 0 : n.id,
          o,
        ]),
        l = (r = L.get(a)) != null ? r : new Map(),
        s = l.get(i);
      if (s != null)
        return s.kind === "Accepted"
          ? babelHelpers.extends({}, s, { visible: X(t) })
          : s;
      (l.set(i, { kind: "Pending" }), L.set(a, l));
      var u = await O(o, t);
      e: {
        if (u.kind === "Accepted") {
          l.set(i, u);
          break e;
        }
        if (u.kind === "Uncertain") {
          l.set(i, { kind: "Uncertain" });
          break e;
        }
        {
          l.delete(i);
          break e;
        }
      }
      return u;
    }
    async function O(e, t) {
      var n = !1;
      try {
        var a = await o("WAWebHatchVmConnection").connectHatchVmApi();
        if (!Q(t) || !K(t)) return { kind: "Stale" };
        if (a == null) return { kind: "Unavailable" };
        var i = new TextEncoder().encode(
          JSON.stringify(
            babelHelpers.extends(
              {},
              e,
              t.sessionId == null ? {} : { session_id: t.sessionId },
            ),
          ),
        );
        n = !0;
        var l = await a.request(
          "POST",
          o("WAWebHatchVmTransport").JarvisPaths.SHOPPING_EVENTS,
          { body: i, timeoutMs: 12e4 },
        );
        return B(l, e, t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: intent handoff failed sent=",
                  "",
                ])),
              n,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-shopping-intent-handoff-failed"),
          n ? { kind: "Uncertain" } : { kind: "Unavailable" }
        );
      }
    }
    function B(e, t, n) {
      if (e.kind === "Rejected") {
        var r = e.statusCode;
        if (r != null && r < 500 && r !== 408 && r !== 429)
          return { kind: "Rejected", call: e };
      }
      if (e.kind === "Failure" && e.reason === "NO_CHANNEL")
        return { kind: "Unavailable" };
      var o = e.kind === "Ok" ? Y(e.value, t, n.sessionId) : null;
      return o == null
        ? { kind: "Uncertain", call: e }
        : { kind: "Accepted", ack: o, visible: X(n) };
    }
    function W(e) {
      var t = e.details,
        n = e.seed;
      return n.unavailable || (e.widgetId != null && !H(e.widgetId))
        ? null
        : n.provider != null
          ? U(e)
          : e.type !== "buy" || n.primaryAction != null
            ? null
            : n.productType === "browser"
              ? n.product.productUrl != null &&
                t == null &&
                e.browserProductUnavailable !== !0
                ? {
                    type: "clicked_purchase",
                    product_url: n.product.productUrl,
                  }
                : null
              : q(e);
    }
    function q(e) {
      var t,
        n = e.details,
        r = e.seed;
      if (r.productType !== "catalog" || n == null || n.seed !== r) return null;
      var a = o("WAWebHatchShoppingData").resolveShoppingVariant(
          n,
          e.selections,
        ),
        i = (t = n.checkoutCreation) != null ? t : r.checkoutCreation;
      return a == null ||
        !H(a.id) ||
        !i ||
        (n.checkoutCreation != null && a.id !== n.id)
        ? null
        : { type: "clicked_purchase", product_id: a.id };
    }
    function U(e) {
      var t = e.details,
        n = e.seed,
        r = n.connector,
        a = n.productId;
      if (
        (r == null ? void 0 : r.productDetails) !== !0 ||
        t == null ||
        t.seed !== n ||
        !H(a) ||
        !H(r.id) ||
        n.productType !== "browser" ||
        (n.primaryAction !== "add_to_cart" &&
          (e.widgetId != null || n.primaryAction != null))
      )
        return null;
      var i = e.type === "add" ? "add_to_cart" : "buy_now",
        l = o("WAWebHatchShoppingData").resolveShoppingVariant(t, e.selections);
      return l == null || !H(l.id) || !t.actions.includes(i)
        ? null
        : V(e, a, l.id, t.id, r);
    }
    function V(e, t, n, r, o) {
      var a = e.type === "add" ? "clicked_add_to_cart" : "clicked_purchase",
        i =
          e.type === "add" && e.widgetId != null
            ? { widget_id: e.widgetId }
            : { connector: o.id };
      return n === t
        ? babelHelpers.extends({ type: a, product_id: t }, i)
        : o.addToCartVariants
          ? babelHelpers.extends(
              { type: a, product_id: t, variant_product_id: n },
              i,
            )
          : e.type === "buy" && n === r
            ? { type: a, product_id: n, connector: o.id }
            : null;
    }
    function H(e) {
      return (
        o("WAWebHatchShoppingData").isShoppingId(e, 160) &&
        new TextEncoder().encode(e).length <= 160
      );
    }
    function G(e) {
      if (e.unavailable) return null;
      if (e.provider != null) {
        var t;
        return ((t = e.connector) == null ? void 0 : t.productDetails) === !0
          ? "product_details"
          : null;
      }
      return e.productType === "catalog"
        ? "product_details"
        : e.productType === "marketplace"
          ? "listing_details"
          : null;
    }
    function z(e) {
      return (
        e.productType === "catalog" && e.provider == null && e.connector == null
      );
    }
    function j(e, t, n) {
      if (!("kind" in t)) return K(t, n);
      var r = w(t.sessionId),
        a = o("WAWebHatchFrontendGating").isHatchShoppingFeatureEnabled(),
        i = t.isVmCurrent(),
        l = z(e) && r && a && i;
      return (
        l ||
          N(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=",
                " check=blocked sessionValid=",
                " featureEnabled=",
                " vmCurrent=",
                "",
              ])),
            n,
            r,
            a,
            i,
          ),
        l
      );
    }
    function K(e, t) {
      var n = w(e.sessionId),
        r = e.accountKey !== "",
        a = e.vmKey !== "",
        i = o("WAWebHatchFrontendGating").isHatchShoppingFeatureEnabled(),
        l = e.isAccountCurrent(),
        s = [n, r, a, i, l].every(Boolean);
      return (
        t != null &&
          !s &&
          N(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=",
                " check=blocked sessionValid=",
                " hasAccount=",
                " hasChannel=",
                " featureEnabled=",
                " sourceCurrent=",
                "",
              ])),
            t,
            n,
            r,
            a,
            i,
            l,
          ),
        s
      );
    }
    function Q(e) {
      var t;
      return (
        ((t = e.signal) == null ? void 0 : t.aborted) !== !0 &&
        e.isViewCurrent()
      );
    }
    function X(e) {
      try {
        return Q(e) && K(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: accepted visibility check failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-shopping-accepted-visibility-failed"),
          !1
        );
      }
    }
    function Y(e, t, n) {
      var r,
        a = (r = o("WAWebHatchJsonReaders")).readString(e, "session_id"),
        i = r.readString(e, "type"),
        l = r.readString(e, "stream_owner_message_id"),
        s = r.readString(e, "channel"),
        u = r.readBool(e, "is_thread"),
        c = r.readString(e, "product_id");
      return i == null ||
        i !== t.type ||
        !o("WAWebHatchShoppingData").isShoppingId(l) ||
        s !== "main" ||
        a == null ||
        u == null ||
        !J(a, u, n) ||
        (t.product_id != null && c !== t.product_id)
        ? null
        : {
            type: i,
            streamOwnerMessageId: l,
            channel: s,
            sessionId: a,
            isThread: u,
            productId: c,
          };
    }
    function J(e, t, n) {
      return E.test(e) && (n == null ? !t : t && e === n);
    }
    ((l.readProductDetails = k),
      (l.isOrdinaryShoppingBrowserProduct = I),
      (l.readBrowserProductDetails = T),
      (l.isShoppingIntentSessionValid = M),
      (l.getShoppingIntentAvailable = A),
      (l.dispatchShoppingIntent = F),
      (l.isOrdinaryShoppingCatalogue = z));
  },
  98,
);
