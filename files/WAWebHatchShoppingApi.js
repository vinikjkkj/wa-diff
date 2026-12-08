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
      var a = H(t);
      return a == null ||
        !o("WAWebHatchShoppingData").isShoppingId(r) ||
        !z(t, n, "preflight")
        ? (P(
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
        : z(e, t, "preflight")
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
          : (P(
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
      if (!K(n))
        return (
          P(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=preflight outcome=Stale",
              ])),
          ),
          { kind: "Stale" }
        );
      var s = "connect";
      try {
        P(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-shopping-details: stage=connect type=",
              "",
            ])),
          l,
        );
        var C = await o("WAWebHatchVmConnection").connectHatchVmApi();
        if (!K(n) || !z(i, n, "after-connect"))
          return (
            P(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-connect outcome=Stale",
                ])),
            ),
            { kind: "Stale" }
          );
        if (C == null)
          return (
            P(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-connect outcome=ReadFailed noSession=true",
                ])),
            ),
            { kind: "ReadFailed" }
          );
        ((s = "request"),
          P(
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
        if (($(b), !K(n) || !z(i, n, "after-response")))
          return (
            P(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-response outcome=Stale",
                ])),
            ),
            { kind: "Stale" }
          );
        if (b.kind !== "Ok") return { kind: "Failed", call: b };
        s = "decode";
        var v = o("WAWebHatchJsonReaders").readField(b.value, "type"),
          S =
            v == null ||
            v === l ||
            (l === "browser_product_details" && v === "product_details")
              ? t(b.value)
              : null;
        return (
          P(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=decode outcome=",
                "",
              ])),
            S == null ? "ReadFailed" : "Ok",
          ),
          S == null
            ? { kind: "ReadFailed" }
            : { kind: "Ok", details: S.details }
        );
      } catch (e) {
        if (
          (P(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=read outcome=ReadFailed exception=true",
              ])),
          ),
          l === "browser_product_details")
        ) {
          var R = x(e);
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: browser detail read failed stage=",
                  " category=",
                  "",
                ])),
              s,
              R,
            )
            .catching(r("err")("Browser shopping detail %s failed (%s)", s, R))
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
    function $(e) {
      var t = e.kind === "Rejected" ? e.statusCode : null;
      P(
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
    function P(e) {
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
    function N(e) {
      return (e.isThread !== !0 || e.sessionId != null) && M(e.sessionId);
    }
    function M(e) {
      return e == null || E.test(e);
    }
    function w(e) {
      return B(e) != null;
    }
    async function A(e, t) {
      var n,
        r,
        o = B(e),
        a = t.sourceKey;
      if (o == null || a == null || !N(t) || !j(t))
        return { kind: "Unavailable" };
      if (!K(t)) return { kind: "Stale" };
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
          ? babelHelpers.extends({}, s, { visible: Q(t) })
          : s;
      (l.set(i, { kind: "Pending" }), L.set(a, l));
      var u = await F(o, t);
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
    async function F(e, t) {
      var n = !1;
      try {
        var a = await o("WAWebHatchVmConnection").connectHatchVmApi();
        if (!K(t) || !j(t)) return { kind: "Stale" };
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
        return O(l, e, t);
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
    function O(e, t, n) {
      if (e.kind === "Rejected") {
        var r = e.statusCode;
        if (r != null && r < 500 && r !== 408 && r !== 429)
          return { kind: "Rejected", call: e };
      }
      if (e.kind === "Failure" && e.reason === "NO_CHANNEL")
        return { kind: "Unavailable" };
      var o = e.kind === "Ok" ? X(e.value, t, n.sessionId) : null;
      return o == null
        ? { kind: "Uncertain", call: e }
        : { kind: "Accepted", ack: o, visible: Q(n) };
    }
    function B(e) {
      var t = e.details,
        n = e.seed;
      return n.unavailable || (e.widgetId != null && !V(e.widgetId))
        ? null
        : n.provider != null
          ? q(e)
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
              : W(e);
    }
    function W(e) {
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
        !V(a.id) ||
        !i ||
        (n.checkoutCreation != null && a.id !== n.id)
        ? null
        : { type: "clicked_purchase", product_id: a.id };
    }
    function q(e) {
      var t = e.details,
        n = e.seed,
        r = n.connector,
        a = n.productId;
      if (
        (r == null ? void 0 : r.productDetails) !== !0 ||
        t == null ||
        t.seed !== n ||
        !V(a) ||
        !V(r.id) ||
        n.productType !== "browser" ||
        (n.primaryAction !== "add_to_cart" &&
          (e.widgetId != null || n.primaryAction != null))
      )
        return null;
      var i = e.type === "add" ? "add_to_cart" : "buy_now",
        l = o("WAWebHatchShoppingData").resolveShoppingVariant(t, e.selections);
      return l == null || !V(l.id) || !t.actions.includes(i)
        ? null
        : U(e, a, l.id, t.id, r);
    }
    function U(e, t, n, r, o) {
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
    function V(e) {
      return (
        o("WAWebHatchShoppingData").isShoppingId(e, 160) &&
        new TextEncoder().encode(e).length <= 160
      );
    }
    function H(e) {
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
    function G(e) {
      return (
        e.productType === "catalog" && e.provider == null && e.connector == null
      );
    }
    function z(e, t, n) {
      if (!("kind" in t)) return j(t, n);
      var r = M(t.sessionId),
        a = o("WAWebHatchFrontendGating").isHatchShoppingFeatureEnabled(),
        i = t.isVmCurrent(),
        l = G(e) && r && a && i;
      return (
        l ||
          P(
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
    function j(e, t) {
      var n = M(e.sessionId),
        r = e.accountKey !== "",
        a = e.vmKey !== "",
        i = o("WAWebHatchFrontendGating").isHatchShoppingFeatureEnabled(),
        l = e.isAccountCurrent(),
        s = [n, r, a, i, l].every(Boolean);
      return (
        t != null &&
          !s &&
          P(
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
    function K(e) {
      var t;
      return (
        ((t = e.signal) == null ? void 0 : t.aborted) !== !0 &&
        e.isViewCurrent()
      );
    }
    function Q(e) {
      try {
        return K(e) && j(e);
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
    function X(e, t, n) {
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
        !Y(a, u, n) ||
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
    function Y(e, t, n) {
      return E.test(e) && (n == null ? !t : t && e === n);
    }
    ((l.readProductDetails = k),
      (l.isOrdinaryShoppingBrowserProduct = I),
      (l.readBrowserProductDetails = T),
      (l.isShoppingIntentSessionValid = N),
      (l.getShoppingIntentAvailable = w),
      (l.dispatchShoppingIntent = A),
      (l.isOrdinaryShoppingCatalogue = G));
  },
  98,
);
