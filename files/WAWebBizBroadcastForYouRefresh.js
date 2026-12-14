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
    "WAWebBusinessBroadcastUserJourneyLogger",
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
      p,
      _ = 3e4,
      f = 15e3,
      g = null;
    function h() {
      var e = M();
      return e != null ? C(e) : Promise.resolve(null);
    }
    async function y() {
      await h();
      var t = await o("WAWebBizBroadcastForYouStore")
        .readForYouSuggestion()
        .catch(function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "BB For You scheduled refresh failed to read the saved suggestion",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("bb-for-you-scheduled-refresh-failed"),
            null
          );
        });
      o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.forYouCronExecuted(
        t != null && t.record.source !== "none" ? t.record.segment : null,
      );
    }
    function C(e) {
      var t = g;
      if (t != null)
        return t.ownerId === e
          ? t.promise
          : t.promise.then(function () {
              return N(e) ? C(e) : null;
            });
      var n = b(e)
        .then(function (t) {
          return N(e) ? t : null;
        })
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "BB For You refresh failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("bb-for-you-refresh-failed"),
            null
          );
        })
        .finally(function () {
          g = null;
        });
      return ((g = { ownerId: e, promise: n }), n);
    }
    async function b(e) {
      var t,
        n = await Promise.all([
          o(
            "WAWebBizBroadcastForYouNetworkSuggestionAction",
          ).fetchForYouNetworkSuggestion(),
          o("WAWebBizBroadcastForYouLocalCohorts").evaluateForYouLocalCohorts(),
          o("WAPromiseTimeout")
            .promiseTimeout(
              o("WAWebBizBroadcastForYouLocalCohorts").getForYouWebsiteButton(),
              f,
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
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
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
        s = n[3],
        d = v(a, i),
        m = l.ok ? l.button : s == null ? void 0 : s.record.button,
        p = await L(d, s, m, e);
      return (
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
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
    function v(e, t) {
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
            replacesSaved: !0,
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
          ? S(t)
          : t.status === "found"
            ? { replacesSaved: !1, type: "winner", winner: R(t.candidate) }
            : { type: "keep" };
      })(e);
    }
    function S(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "found" &&
          "candidate" in e &&
          "higherUnavailable" in e
        ) {
          var t = e.candidate,
            n = e.higherUnavailable;
          return { replacesSaved: !n, type: "winner", winner: R(t) };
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
    function R(e) {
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
    function L(e, t, n, r) {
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
          return T(r);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "winner" &&
          e.replacesSaved === !1 &&
          "winner" in e
        ) {
          var o = e.winner;
          return t != null ? Promise.resolve(null) : k(o, n, r);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "winner" &&
          e.replacesSaved === !0 &&
          "winner" in e
        ) {
          var a = e.winner;
          return t != null && x(t.record, a) ? E(t, a, n) : k(a, n, r);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    async function E(e, t, n) {
      var r = babelHelpers.extends({}, e.record, {
        button: n,
        fetchedAtMs: Date.now(),
        text: t.text,
      });
      return N(r.ownerId)
        ? (await D(function () {
            return o("WAWebBizBroadcastForYouStore").updateForYouRecord(r);
          }),
          { bytes: e.bytes, record: r })
        : null;
    }
    async function k(e, t, n) {
      var r = await w(e);
      return r == null || !N(n) ? null : I($(e, t, r.mimetype, n), r.bytes);
    }
    async function I(e, t) {
      return N(e.ownerId)
        ? (await D(function () {
            return o("WAWebBizBroadcastForYouStore").saveForYouSuggestion(e, t);
          }),
          { bytes: t, record: babelHelpers.extends({}, e, { imageKey: null }) })
        : null;
    }
    async function T(e) {
      return N(e)
        ? (await D(function () {
            return o("WAWebBizBroadcastForYouStore").clearForYouSuggestion(e);
          }),
          {
            bytes: null,
            record: babelHelpers.extends({}, $(null, null, null, e), {
              imageKey: null,
            }),
          })
        : null;
    }
    async function D(e) {
      try {
        await e();
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "BB For You save failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("bb-for-you-save-failed");
      }
    }
    function x(e, t) {
      return e.source === t.source && e.assetId === t.assetId;
    }
    function $(e, t, n, r) {
      var o,
        a = (o = e == null ? void 0 : e.source) != null ? o : "none";
      return {
        assetId: e == null ? void 0 : e.assetId,
        button: e != null ? t : null,
        fetchedAtMs: Date.now(),
        mimetype: n,
        ownerId: r,
        segment: P(a),
        source: a,
        text: e == null ? void 0 : e.text,
        version: 1,
      };
    }
    function P(e) {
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
    function N(e) {
      return M() === e;
    }
    function M() {
      try {
        return o("WAWebBizBroadcastForYouStore").getForYouOwnerId();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You owner lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bb-for-you-owner-lookup-failed"),
          null
        );
      }
    }
    async function w(e) {
      var t = !1;
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          A(e).then(async function (e) {
            return t ? null : O(e);
          }),
          _,
          "For You image acquisition timed out",
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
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
    async function A(e) {
      if (e.image.type === "url") return F(e.image.url);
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
    async function F(e) {
      var t = new AbortController(),
        n = window.setTimeout(function () {
          return t.abort();
        }, _);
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
    async function O(e) {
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
    ((l.refreshForYouSuggestion = h), (l.refreshScheduledForYouSuggestion = y));
  },
  98,
);
