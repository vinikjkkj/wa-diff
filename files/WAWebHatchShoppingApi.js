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
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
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
      S = new WeakMap(),
      R = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    async function L(t, n, a) {
      a === void 0 && (a = t.productId);
      var i = A(t);
      if (
        i == null ||
        !o("WAWebHatchShoppingData").isShoppingId(a) ||
        !O(t, n, "preflight")
      )
        return (
          k(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=preflight outcome=Unavailable supportedType=",
                " productUnavailable=",
                " productIdValid=",
                "",
              ])),
            i != null,
            t.unavailable,
            o("WAWebHatchShoppingData").isShoppingId(a),
          ),
          { kind: "Unavailable" }
        );
      if (!W(n))
        return (
          k(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=preflight outcome=Stale",
              ])),
          ),
          { kind: "Stale" }
        );
      try {
        var l, h;
        k(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-shopping-details: stage=connect type=",
              "",
            ])),
          i,
        );
        var y = await o("WAWebHatchVmConnection").connectHatchVmApi();
        if (!W(n) || !O(t, n, "after-connect"))
          return (
            k(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-connect outcome=Stale",
                ])),
            ),
            { kind: "Stale" }
          );
        if (y == null)
          return (
            k(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-connect outcome=ReadFailed noSession=true",
                ])),
            ),
            { kind: "ReadFailed" }
          );
        k(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-shopping-details: stage=get type=",
              "",
            ])),
          i,
        );
        var C = await y.request(
          "GET",
          o("WAWebHatchVmTransport").JarvisPaths.SHOPPING(
            a,
            i,
            (l = (h = t.connector) == null ? void 0 : h.id) != null ? l : null,
            o("WAWebHatchShoppingReadOptions").getShoppingReadOptions(t),
          ),
          { timeoutMs: 6e4 },
        );
        if ((E(C), !W(n) || !O(t, n, "after-response")))
          return (
            k(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping-details: stage=after-response outcome=Stale",
                ])),
            ),
            { kind: "Stale" }
          );
        if (C.kind !== "Ok") return { kind: "Failed", call: C };
        var b = o("WAWebHatchJsonReaders").readField(C.value, "type"),
          v =
            b == null || b === i
              ? o("WAWebHatchShoppingData").decodeShoppingDetails(
                  o("WAWebHatchJsonReaders").readObject(C.value, "data"),
                  t,
                  a,
                )
              : null;
        return (
          k(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=decode outcome=",
                "",
              ])),
            v == null ? "ReadFailed" : "Ok",
          ),
          v == null ? { kind: "ReadFailed" } : { kind: "Ok", details: v }
        );
      } catch (e) {
        return (
          k(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-shopping-details: stage=read outcome=ReadFailed exception=true",
              ])),
          ),
          o("WALogger")
            .WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: detail read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-shopping-detail-read-failed"),
          { kind: "ReadFailed" }
        );
      }
    }
    function E(e) {
      var t = e.kind === "Rejected" ? e.statusCode : null;
      k(
        h ||
          (h = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-shopping-details: stage=response result=",
            " httpStatus=",
            "",
          ])),
        e.kind,
        t != null ? t : "not-reported",
      );
    }
    function k(e) {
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
    function I(e) {
      return $(e) != null;
    }
    async function T(e, t) {
      var n,
        r,
        o = $(e),
        a = t.sourceKey;
      if (o == null || a == null || !B(t)) return { kind: "Unavailable" };
      if (!W(t)) return { kind: "Stale" };
      var i = JSON.stringify([
          t.accountKey,
          t.vmKey,
          t.sessionId,
          t.accountGeneration,
          (n = e.seed.connector) == null ? void 0 : n.id,
          o,
        ]),
        l = (r = S.get(a)) != null ? r : new Map(),
        s = l.get(i);
      if (s != null)
        return s.kind === "Accepted"
          ? babelHelpers.extends({}, s, { visible: q(t) })
          : s;
      (l.set(i, { kind: "Pending" }), S.set(a, l));
      var u = await D(o, t);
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
    async function D(e, t) {
      var n = !1;
      try {
        var a = await o("WAWebHatchVmConnection").connectHatchVmApi();
        if (!W(t) || !B(t)) return { kind: "Stale" };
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
        return x(l, e, t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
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
    function x(e, t, n) {
      if (e.kind === "Rejected") {
        var r = e.statusCode;
        if (r != null && r < 500 && r !== 408 && r !== 429)
          return { kind: "Rejected", call: e };
      }
      if (e.kind === "Failure" && e.reason === "NO_CHANNEL")
        return { kind: "Unavailable" };
      var o = e.kind === "Ok" ? U(e.value, t, n.sessionId) : null;
      return o == null
        ? { kind: "Uncertain", call: e }
        : { kind: "Accepted", ack: o, visible: q(n) };
    }
    function $(e) {
      var t = e.details,
        n = e.seed;
      return n.unavailable || (e.widgetId != null && !w(e.widgetId))
        ? null
        : n.provider != null
          ? N(e)
          : e.type !== "buy" || n.primaryAction != null
            ? null
            : n.productType === "browser"
              ? n.product.productUrl != null && t == null
                ? {
                    type: "clicked_purchase",
                    product_url: n.product.productUrl,
                  }
                : null
              : P(e);
    }
    function P(e) {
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
        !w(a.id) ||
        !i ||
        (n.checkoutCreation != null && a.id !== n.id)
        ? null
        : { type: "clicked_purchase", product_id: a.id };
    }
    function N(e) {
      var t = e.details,
        n = e.seed,
        r = n.connector,
        a = n.productId;
      if (
        (r == null ? void 0 : r.productDetails) !== !0 ||
        t == null ||
        t.seed !== n ||
        !w(a) ||
        !w(r.id) ||
        n.productType !== "browser" ||
        (n.primaryAction !== "add_to_cart" &&
          (e.widgetId != null || n.primaryAction != null))
      )
        return null;
      var i = e.type === "add" ? "add_to_cart" : "buy_now",
        l = o("WAWebHatchShoppingData").resolveShoppingVariant(t, e.selections);
      return l == null || !w(l.id) || !t.actions.includes(i)
        ? null
        : M(e, a, l.id, t.id, r);
    }
    function M(e, t, n, r, o) {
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
    function w(e) {
      return (
        o("WAWebHatchShoppingData").isShoppingId(e, 160) &&
        new TextEncoder().encode(e).length <= 160
      );
    }
    function A(e) {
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
    function F(e) {
      return (
        e.productType === "catalog" && e.provider == null && e.connector == null
      );
    }
    function O(e, t, n) {
      if (!("kind" in t)) return B(t, n);
      var r = t.sessionId == null || R.test(t.sessionId),
        a = o("WAWebHatchFrontendGating").isHatchShoppingFeatureEnabled(),
        i = t.isVmCurrent(),
        l = F(e) && r && a && i;
      return (
        l ||
          k(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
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
    function B(e, t) {
      var n = e.sessionId == null || R.test(e.sessionId),
        r = e.accountKey !== "",
        a = e.vmKey !== "",
        i = o("WAWebHatchFrontendGating").isHatchShoppingFeatureEnabled(),
        l = e.isAccountCurrent(),
        s = [n, r, a, i, l].every(Boolean);
      return (
        t != null &&
          !s &&
          k(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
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
    function W(e) {
      var t;
      return (
        ((t = e.signal) == null ? void 0 : t.aborted) !== !0 &&
        e.isViewCurrent()
      );
    }
    function q(e) {
      try {
        return W(e) && B(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-shopping: accepted visibility check failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-shopping-accepted-visibility-failed"),
          !1
        );
      }
    }
    function U(e, t, n) {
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
        !V(a, u, n) ||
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
    function V(e, t, n) {
      return R.test(e) && (n == null ? !t : t && e === n);
    }
    ((l.readProductDetails = L),
      (l.getShoppingIntentAvailable = I),
      (l.dispatchShoppingIntent = T),
      (l.isOrdinaryShoppingCatalogue = F));
  },
  98,
);
