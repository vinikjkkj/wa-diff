__d(
  "WAWebBizBroadcastForYouRefresh",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebBizBroadcastContextualEntrypointUtils",
    "WAWebBizBroadcastForYouFailureLog",
    "WAWebBizBroadcastForYouLocalCohorts",
    "WAWebBizBroadcastForYouNetworkSuggestionAction",
    "WAWebBizBroadcastForYouStore",
    "WAWebBizBroadcastRemoteMediaFile",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebFileUtils",
    "WAWebMediaGatingUtils",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e4,
      u = 15e3,
      c = null;
    function d() {
      var e = T();
      return e != null ? p(e) : Promise.resolve(null);
    }
    async function m() {
      await d();
      var e = await o("WAWebBizBroadcastForYouStore")
        .readForYouSuggestion()
        .catch(function (e) {
          return (
            o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
              "bb-for-you-scheduled-refresh-failed",
              "BB For You scheduled refresh failed to read the saved suggestion",
              e,
            ),
            null
          );
        });
      o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.forYouCronExecuted(
        e != null && e.record.source !== "none" ? e.record.segment : null,
      );
    }
    function p(e) {
      var t = c;
      if (t != null)
        return t.ownerId === e
          ? t.promise
          : t.promise.then(function () {
              return I(e) ? p(e) : null;
            });
      var n = _(e)
        .then(function (t) {
          return I(e) ? t : null;
        })
        .catch(function (e) {
          return (
            o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
              "bb-for-you-refresh-failed",
              "BB For You refresh failed",
              e,
            ),
            null
          );
        })
        .finally(function () {
          c = null;
        });
      return ((c = { ownerId: e, promise: n }), n);
    }
    async function _(t) {
      var n,
        r = await Promise.all([
          o(
            "WAWebBizBroadcastForYouNetworkSuggestionAction",
          ).fetchForYouNetworkSuggestion(),
          o("WAWebBizBroadcastForYouLocalCohorts").evaluateForYouLocalCohorts(),
          o("WAPromiseTimeout")
            .promiseTimeout(
              o("WAWebBizBroadcastForYouLocalCohorts").getForYouWebsiteButton(),
              u,
              "For You website lookup timed out",
            )
            .then(
              function (e) {
                return { button: e, ok: !0 };
              },
              function (e) {
                return (
                  o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
                    "bb-for-you-website-lookup-failed",
                    "BB For You website lookup failed",
                    e,
                  ),
                  { button: null, ok: !1 }
                );
              },
            ),
          o("WAWebBizBroadcastForYouStore").readForYouSuggestion(),
        ]),
        a = r[0],
        i = r[1],
        l = r[2],
        s = r[3],
        c = f(a, i),
        d = l.ok ? l.button : s == null ? void 0 : s.record.button,
        m = await y(c, s, d, t);
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "BB For You refresh: ",
              " ",
              "",
            ])),
          c.type,
          (n = m == null ? void 0 : m.record.segment) != null ? n : "kept",
        ),
        m
      );
    }
    function f(e, t) {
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
          ? g(t)
          : t.status === "found"
            ? { replacesSaved: !1, type: "winner", winner: h(t.candidate) }
            : { type: "keep" };
      })(e);
    }
    function g(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "found" &&
          "candidate" in e &&
          "higherUnavailable" in e
        ) {
          var t = e.candidate,
            n = e.higherUnavailable;
          return { replacesSaved: !n, type: "winner", winner: h(t) };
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
    function h(e) {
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
    function y(e, t, n, r) {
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
          return S(r);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "winner" &&
          e.replacesSaved === !1 &&
          "winner" in e
        ) {
          var o = e.winner;
          return t != null ? Promise.resolve(null) : b(o, n, r);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "winner" &&
          e.replacesSaved === !0 &&
          "winner" in e
        ) {
          var a = e.winner;
          return t != null && L(t.record, a) ? C(t, a, n) : b(a, n, r);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    async function C(e, t, n) {
      var r = babelHelpers.extends({}, e.record, {
        button: n,
        fetchedAtMs: Date.now(),
        text: t.text,
      });
      return I(r.ownerId)
        ? (await R(function () {
            return o("WAWebBizBroadcastForYouStore").updateForYouRecord(r);
          }),
          { bytes: e.bytes, record: r })
        : null;
    }
    async function b(e, t, n) {
      var r = await D(e);
      return r == null || !I(n) ? null : v(E(e, t, r.mimetype, n), r.bytes);
    }
    async function v(e, t) {
      return I(e.ownerId)
        ? (await R(function () {
            return o("WAWebBizBroadcastForYouStore").saveForYouSuggestion(e, t);
          }),
          { bytes: t, record: babelHelpers.extends({}, e, { imageKey: null }) })
        : null;
    }
    async function S(e) {
      return I(e)
        ? (await R(function () {
            return o("WAWebBizBroadcastForYouStore").clearForYouSuggestion(e);
          }),
          {
            bytes: null,
            record: babelHelpers.extends({}, E(null, null, null, e), {
              imageKey: null,
            }),
          })
        : null;
    }
    async function R(e) {
      try {
        await e();
      } catch (e) {
        o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
          "bb-for-you-save-failed",
          "BB For You save failed",
          e,
        );
      }
    }
    function L(e, t) {
      return e.source === t.source && e.assetId === t.assetId;
    }
    function E(e, t, n, r) {
      var o,
        a = (o = e == null ? void 0 : e.source) != null ? o : "none";
      return {
        assetId: e == null ? void 0 : e.assetId,
        button: e != null ? t : null,
        fetchedAtMs: Date.now(),
        mimetype: n,
        ownerId: r,
        segment: k(a),
        source: a,
        text: e == null ? void 0 : e.text,
        version: 1,
      };
    }
    function k(e) {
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
    function I(e) {
      return T() === e;
    }
    function T() {
      try {
        return o("WAWebBizBroadcastForYouStore").getForYouOwnerId();
      } catch (e) {
        return (
          o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
            "bb-for-you-owner-lookup-failed",
            "BB For You owner lookup failed",
            e,
          ),
          null
        );
      }
    }
    async function D(e) {
      var t = !1;
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          x(e).then(async function (e) {
            return t ? null : P(e);
          }),
          s,
          "For You image acquisition timed out",
        );
      } catch (t) {
        return (
          o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
            "bb-for-you-image-download-failed",
            "BB For You image download failed for " + e.source,
            t,
          ),
          null
        );
      } finally {
        t = !0;
      }
    }
    async function x(e) {
      if (e.image.type === "url") return $(e.image.url);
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
    async function $(e) {
      var t = new AbortController(),
        n = window.setTimeout(function () {
          return t.abort();
        }, s);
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
    async function P(e) {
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
    ((l.refreshForYouSuggestion = d), (l.refreshScheduledForYouSuggestion = m));
  },
  98,
);
