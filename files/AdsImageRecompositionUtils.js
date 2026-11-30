__d(
  "AdsImageRecompositionUtils",
  [
    "AdsImageAspectRatioUtils",
    "AdsImageInfoStoreUtils",
    "AsyncTypedRequest",
    "Promise",
    "XAdsImageRecompositionControllerRouteBuilder",
    "err",
    "gkx",
    "immutable",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["90x160"];
    function u(e) {
      return e != null && e.silent ? r("gkx")("2911") : r("gkx")("2956");
    }
    function c(e) {
      return e != null && e.silent ? r("gkx")("21256") : r("gkx")("21368");
    }
    function d(e) {
      var t = o("AdsImageAspectRatioUtils").getCropKeyFromAspectRatioType(e);
      return t != null && s.includes(t.toString());
    }
    var m = new Set(["SQUARE", "VERTICAL", "THREE_BY_FOUR"]);
    function p(e) {
      var t =
        e != null
          ? o("AdsImageAspectRatioUtils").getAspectRatioTypeFromImage(e)
          : null;
      return t != null && m.has(t);
    }
    var _ = 3e4;
    function f(t, o, a) {
      var i,
        l = r("AdsImageInfoStoreUtils").getImageHashOrURIFromImageID(o),
        u = (a == null ? void 0 : a.forceRegenerate) === !0,
        c = _,
        d = new (r("AsyncTypedRequest"))(
          r("XAdsImageRecompositionControllerRouteBuilder").buildUri({
            ad_account_id: t,
            image_hash: l,
            target_aspect_ratios:
              (i = a == null ? void 0 : a.targetCropKeys) != null ? i : s,
            force_regenerate: u,
            request_uuid: a == null ? void 0 : a.requestUuid,
          }),
        )
          .setMethod("POST")
          .promisePayload(),
        m = new (e || (e = n("Promise")))(function (e) {
          r("setTimeout")(e, c);
        }).then(function () {
          throw r("err")("Recomposition request timed out");
        });
      return e.race([d, m]);
    }
    function g(e) {
      var t = e.recomposition_results;
      if (t == null) return r("immutable").Map();
      var n = r("immutable").Map();
      for (var a of Object.keys(t)) {
        var i = t[a],
          l = o("AdsImageAspectRatioUtils").getAspectRatioTypeFromCropKey(
            o("AdsImageAspectRatioUtils").getCropKeyFromString(a),
          );
        if (l != null) {
          var s, u;
          n = n.set(l, {
            imageHash: (s = i.image_hash) != null ? s : "",
            imageURL: (u = i.image_url) != null ? u : "",
            status: i.status,
          });
        }
      }
      return n;
    }
    ((l.PAC_GENAI_RECOMPOSITION_TARGET_CROP_KEYS = s),
      (l.isGenAIRecompositionCropStepEnabled = u),
      (l.isRecompositionSeedAfterSmartCropEnabled = c),
      (l.isRecompositionEnabledForAspectRatio = d),
      (l.isRecompositionEligibleSeed = p),
      (l.getRecompositionAsyncRequestPromise = f),
      (l.loadRecompositionPayloadToMap = g));
  },
  98,
);
