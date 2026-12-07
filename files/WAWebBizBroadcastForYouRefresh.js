__d(
  "WAWebBizBroadcastForYouRefresh",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBizBroadcastContextualEntrypointUtils",
    "WAWebBizBroadcastForYouLocalCohorts",
    "WAWebBizBroadcastForYouNetworkSuggestionAction",
    "WAWebBizBroadcastForYouStore",
    "WAWebBizBroadcastRemoteMediaFile",
    "WAWebFileUtils",
    "WAWebMediaGatingUtils",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = 3e4,
      _ = 15e3,
      f = null;
    function g() {
      var e = P();
      return e != null ? h(e) : Promise.resolve(null);
    }
    function h(t) {
      var n = f;
      if (n != null)
        return n.ownerId === t
          ? n.promise
          : n.promise.then(function () {
              return $(t) ? h(t) : null;
            });
      var a = y(t)
        .then(function (e) {
          return $(t) ? e : null;
        })
        .catch(function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "BB For You refresh failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("bb-for-you-refresh-failed"),
            null
          );
        })
        .finally(function () {
          f = null;
        });
      return ((f = { ownerId: t, promise: a }), a);
    }
    async function y(e) {
      var t,
        n = await Promise.all([
          o(
            "WAWebBizBroadcastForYouNetworkSuggestionAction",
          ).fetchForYouNetworkSuggestion(),
          o("WAWebBizBroadcastForYouLocalCohorts").evaluateForYouLocalCohorts(),
          o("WAPromiseTimeout")
            .promiseTimeout(
              o("WAWebBizBroadcastForYouLocalCohorts").getForYouWebsiteButton(),
              _,
              "For You website lookup timed out",
            )
            .then(
              function (e) {
                return { button: e, ok: !0 };
              },
              function (e) {
                return (
                  o("WALogger")
                    .WARN(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "BB For You website lookup failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e))
                    .sendLogs("bb-for-you-website-lookup-failed"),
                  { button: null, ok: !1 }
                );
              },
            ),
          o("WAWebBizBroadcastForYouStore").readForYouSuggestion(),
        ]),
        a = n[0],
        i = n[1],
        l = n[2],
        c = n[3],
        d = C(a, i),
        m = l.ok ? l.button : c == null ? void 0 : c.record.button,
        p = await S(d, c, m, e);
      return (
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "BB For You refresh: ",
              " ",
              "",
            ])),
          d.type,
          (t = p == null ? void 0 : p.record.segment) != null ? t : "kept",
        ),
        p
      );
    }
    function C(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.outcome === "found" &&
          "assetId" in e &&
          "imageUrl" in e &&
          "source" in e &&
          "text" in e
        ) {
          var n = e.assetId,
            r = e.imageUrl,
            o = e.source,
            a = e.text;
          return {
            save: !0,
            type: "winner",
            winner: {
              assetId: n,
              image: { type: "url", url: r },
              source: o,
              text: a,
            },
          };
        }
        return ((typeof e == "object" && e !== null) ||
          typeof e == "function") &&
          e.outcome === "none"
          ? b(t)
          : t.status === "found"
            ? { save: !1, type: "winner", winner: v(t.candidate) }
            : { type: "keep" };
      })(e);
    }
    function b(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "found" &&
          "candidate" in e &&
          "higherUnavailable" in e
        ) {
          var t = e.candidate,
            n = e.higherUnavailable;
          return { save: !n, type: "winner", winner: v(t) };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "none"
        )
          return { type: "none" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "unavailable"
        )
          return { type: "keep" };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function v(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.source === "status" &&
          "assetId" in e &&
          "caption" in e &&
          "msg" in e
        ) {
          var t = e.assetId,
            n = e.caption,
            r = e.msg;
          return {
            assetId: t,
            image: { msg: r, type: "msg" },
            source: "status",
            text: n,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "source" in e &&
          "assetId" in e &&
          "imageUrl" in e
        ) {
          var o = e.source,
            a = e.assetId,
            i = e.imageUrl;
          return {
            assetId: a,
            image: { type: "url", url: i },
            source: o,
            text: null,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function S(e, t, n, r) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "keep"
        )
          return Promise.resolve(null);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "none"
        )
          return k(r);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "winner" &&
          e.save === !1 &&
          "winner" in e
        ) {
          var o = e.winner;
          return t != null ? Promise.resolve(null) : L(o, n, r, !1);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "winner" &&
          e.save === !0 &&
          "winner" in e
        ) {
          var a = e.winner;
          return t != null && T(t.record, a) ? R(t, a, n) : L(a, n, r, !0);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    async function R(e, t, n) {
      var r = babelHelpers.extends({}, e.record, {
        button: n,
        fetchedAtMs: Date.now(),
        text: t.text,
      });
      return $(r.ownerId)
        ? (await I(function () {
            return o("WAWebBizBroadcastForYouStore").updateForYouRecord(r);
          }),
          { bytes: e.bytes, record: r })
        : null;
    }
    async function L(e, t, n, r) {
      var o = await N(e);
      if (o == null || !$(n)) return null;
      var a = D(e, t, o.mimetype, n);
      return r
        ? E(a, o.bytes)
        : {
            bytes: o.bytes,
            record: babelHelpers.extends({}, a, { imageKey: null }),
          };
    }
    async function E(e, t) {
      return $(e.ownerId)
        ? (await I(function () {
            return o("WAWebBizBroadcastForYouStore").saveForYouSuggestion(e, t);
          }),
          { bytes: t, record: babelHelpers.extends({}, e, { imageKey: null }) })
        : null;
    }
    async function k(e) {
      return $(e)
        ? (await I(function () {
            return o("WAWebBizBroadcastForYouStore").clearForYouSuggestion(e);
          }),
          {
            bytes: null,
            record: babelHelpers.extends({}, D(null, null, null, e), {
              imageKey: null,
            }),
          })
        : null;
    }
    async function I(e) {
      try {
        await e();
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "BB For You save failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("bb-for-you-save-failed");
      }
    }
    function T(e, t) {
      return e.source === t.source && e.assetId === t.assetId;
    }
    function D(e, t, n, r) {
      var o,
        a = (o = e == null ? void 0 : e.source) != null ? o : "none";
      return {
        assetId: e == null ? void 0 : e.assetId,
        button: e != null ? t : null,
        fetchedAtMs: Date.now(),
        mimetype: n,
        ownerId: r,
        segment: x(a),
        source: a,
        text: e == null ? void 0 : e.text,
        version: 1,
      };
    }
    function x(e) {
      return e === "native_ad"
        ? "native_ads"
        : e === "facebook" || e === "instagram"
          ? "instagram_facebook"
          : e === "label"
            ? "label_user"
            : e === "catalog" ||
                e === "status" ||
                e === "profile_photo" ||
                e === "none"
              ? e
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function $(e) {
      return P() === e;
    }
    function P() {
      try {
        return o("WAWebBizBroadcastForYouStore").getForYouOwnerId();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You owner lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bb-for-you-owner-lookup-failed"),
          null
        );
      }
    }
    async function N(e) {
      var t = !1;
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          M(e).then(async function (e) {
            return t ? null : A(e);
          }),
          p,
          "For You image acquisition timed out",
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You image download failed for ",
                  "",
                ])),
              e.source,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-for-you-image-download-failed"),
          null
        );
      } finally {
        t = !0;
      }
    }
    async function M(e) {
      if (e.image.type === "url") return w(e.image.url);
      var t = e.image.msg,
        n = await o(
          "WAWebBizBroadcastContextualEntrypointUtils",
        ).getAttachmentDataFromMsg(t, t.type, function (e) {
          throw e;
        });
      (n == null ? void 0 : n.previewUrl) != null &&
        URL.revokeObjectURL(n.previewUrl);
      var a = n == null ? void 0 : n.file;
      if (a == null) throw r("err")("For You Status image is not available");
      return a;
    }
    async function w(e) {
      var t = new AbortController(),
        n = window.setTimeout(function () {
          return t.abort();
        }, p);
      try {
        var r = await o(
            "WAWebBizBroadcastRemoteMediaFile",
          ).fetchRemoteMediaFile({
            fileName: "for-you-suggestion",
            mediaType: "image",
            signal: t.signal,
            url: e,
          }),
          a = r.file;
        return a;
      } finally {
        window.clearTimeout(n);
      }
    }
    async function A(e) {
      if (e.size > o("WAWebMediaGatingUtils").getUploadLimit("image", null))
        throw r("err")("For You image is over the media upload limit");
      var t = await createImageBitmap(e);
      return (
        t.close(),
        {
          bytes: await o("WAWebFileUtils").blobToArrayBuffer(e),
          mimetype: e.type,
        }
      );
    }
    l.refreshForYouSuggestion = g;
  },
  98,
);
