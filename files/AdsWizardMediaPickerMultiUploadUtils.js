__d(
  "AdsWizardMediaPickerMultiUploadUtils",
  [
    "AdImageSpecCropKeys",
    "AdsImageIDClasses",
    "AdsImageIDUtils",
    "AdsPageTypes",
    "gkx",
    "immutable",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t) {
      return e === t
        ? !0
        : e == null || t == null
          ? !1
          : e instanceof o("AdsImageIDClasses").AdsExternalImageID &&
              t instanceof o("AdsImageIDClasses").AdsExternalImageID
            ? e.getComparableSignature() === t.getComparableSignature()
              ? !0
              : e instanceof
                    o("AdsImageIDClasses").AdsExternalImageWithHashID &&
                  t instanceof o("AdsImageIDClasses").AdsExternalImageWithHashID
                ? e.getHash() === t.getHash()
                : !1
            : !1;
    }
    function u(e, t) {
      return e == null || t == null
        ? e == null && t == null
        : e.type === "image" && t.type === "image"
          ? s(e.id, t.id)
          : e.id === t.id;
    }
    function c(e, t, n) {
      var r = o("AdsImageIDUtils").getImageID({
        accountID: e,
        hash: t,
        url: n,
      });
      return r != null && t != null && n != null
        ? o("AdsImageIDClasses").AdsImageID.fromExternalURLWithHash(n, t)
        : r;
    }
    var d = r("immutable").Map({
        "100x100": "SQUARE",
        "160x90": "HORIZONTAL",
        "400x500": "VERTICAL",
        "90x160": "FULLSCREEN_VERTICAL",
      }),
      m = r("immutable").Map({
        "100x100": "SQUARE",
        "191x100": "HORIZONTAL",
        "90x160": "FULLSCREEN_VERTICAL",
      }),
      p = r("immutable").Map(
        ((e = {}),
        (e["1:1"] = "100x100"),
        (e["16:9"] = "160x90"),
        (e["4:5"] = "400x500"),
        (e["9:16"] = "90x160"),
        e),
      ),
      _ = [
        {
          placement: r("AdsPageTypes").MOBILE_FEED,
          width: 1080,
          height: 1080,
          minWarningWidth: 600,
          minWarningHeight: 600,
          aspectRatio: 1,
          cropKey: r("AdImageSpecCropKeys")["100x100"],
        },
        {
          placement: r("AdsPageTypes").MOBILE_FEED,
          width: 1080,
          height: 1920,
          minWarningWidth: 450,
          minWarningHeight: 800,
          aspectRatio: 0.5625,
          cropKey: r("AdImageSpecCropKeys")["90x160"],
        },
        {
          placement: r("AdsPageTypes").MOBILE_FEED,
          width: 1200,
          height: 628,
          minWarningWidth: 610,
          minWarningHeight: 318,
          aspectRatio: 1.91,
          cropKey: r("AdImageSpecCropKeys")["191x100"],
        },
      ];
    function f(e) {
      return e
        ? r("gkx")("17288") || r("gkx")("24840")
        : r("gkx")("17287") || r("gkx")("24843");
    }
    function g() {
      return r("gkx")("8927");
    }
    function h(e) {
      return e ? r("gkx")("10831") : r("gkx")("11022");
    }
    function y(e) {
      return e ? r("gkx")("13420") : r("gkx")("11398");
    }
    function C(e) {
      return e ? r("gkx")("21801") : r("gkx")("21802");
    }
    function b() {
      return r("gkx")("20635");
    }
    function v(e) {
      return e ? r("gkx")("9323") : r("gkx")("9347");
    }
    function S(e) {
      return e !== !0 ? !1 : r("gkx")("1342");
    }
    function R(e) {
      return e !== !0 ? !1 : r("gkx")("7811");
    }
    function L() {
      var e = r("qex")._("1566");
      return e != null ? e : 0;
    }
    function E() {
      return C("silent");
    }
    function k(e) {
      return e ? r("gkx")("16196") : r("gkx")("23154");
    }
    function I() {
      return r("gkx")("23155");
    }
    function T(e) {
      return e ? r("gkx")("5123") : r("gkx")("5352");
    }
    function D() {
      return r("gkx")("23928");
    }
    function x() {
      return !1;
    }
    function $() {
      return !0;
    }
    function P() {
      return x() ? !1 : D();
    }
    function N() {
      return !r("justknobx")._("4949");
    }
    function M(e) {
      return e !== !0 ? !1 : r("gkx")("25342");
    }
    function w(e) {
      return e ? r("gkx")("25991") : r("gkx")("25992");
    }
    function A() {
      return !r("justknobx")._("3220");
    }
    function F(e) {
      return e ? r("gkx")("6223") : r("gkx")("6315");
    }
    function O(e, t) {
      return !e || !A() ? !1 : F(t);
    }
    function B(e, t, n, r) {
      var a,
        i,
        l =
          e == null || (a = e.images) == null
            ? void 0
            : a
                .map(function (e) {
                  var n = e.hash,
                    a = e.url,
                    i = o("AdsImageIDUtils").getImageID({
                      accountID: r,
                      hash: n,
                      url: a,
                    });
                  if (i == null) return null;
                  var l = t(i).map(function (e) {
                      return e.getTyped();
                    }),
                    s = c(r, n, a),
                    u = { type: "image", id: s != null ? s : i },
                    d = babelHelpers.extends({}, u, {
                      asset: l,
                      crops: null,
                      trimmingParams: null,
                    });
                  return d;
                })
                .filter(Boolean),
        s = new Set(),
        u =
          e == null || (i = e.videos) == null
            ? void 0
            : i
                .map(function (e) {
                  var t = e == null ? void 0 : e.original_video_id;
                  if (t != null && t !== "") {
                    if (s.has(t)) return null;
                    s.add(t);
                    var r = n(t),
                      o = { type: "video", id: t },
                      a = babelHelpers.extends({}, o, {
                        asset: r,
                        crops: null,
                        trimmingParams: null,
                      });
                    return a;
                  } else {
                    var i,
                      l,
                      u = e == null ? void 0 : e.video_id;
                    if (u == null) return null;
                    var c = n(u),
                      d =
                        (i =
                          (l = c.croppedFromVideoID) != null
                            ? l
                            : c.trimmedFromVideoID) != null
                          ? i
                          : u;
                    if (s.has(d)) return null;
                    s.add(d);
                    var m = d === u ? c : n(d),
                      p = { type: "video", id: d },
                      _ = babelHelpers.extends({}, p, {
                        asset: m,
                        crops: null,
                        trimmingParams: null,
                      });
                    return _;
                  }
                })
                .filter(Boolean);
      return { images: l, videos: u };
    }
    function W(e, t) {
      return e.filter(function (e) {
        return e != null && (e == null ? void 0 : e.type) === t;
      });
    }
    function q(e) {
      var t, n;
      return (e == null ? void 0 : e.type) === "image"
        ? (t = o("AdsImageIDUtils").getImageHashFromID(
            e == null ? void 0 : e.id,
          )) != null
          ? t
          : e == null || (n = e.asset) == null || (n = n.getValue()) == null
            ? void 0
            : n.url
        : e == null
          ? void 0
          : e.id;
    }
    function U(e) {
      return e;
    }
    ((l.areImageIDsEqual = s),
      (l.areAssetIDsEqual = u),
      (l.getSelectionImageID = c),
      (l.PSEUDO_CROP_VIDEO_CROP_KEYS = d),
      (l.PSEUDO_CROP_IMAGE_CROP_KEYS = m),
      (l.VCE_ASPECT_RATIO_TO_CROP_KEY_MAP = p),
      (l.PSEUDO_CROP_IMAGE_SPECS = _),
      (l.isEligibleForMultiUpload = f),
      (l.isMultiMediaBulkEditDisabled = g),
      (l.isSingleMultiMediaBulkEditEnabled = h),
      (l.isEligibleForImageSmartCrop = y),
      (l.isEligibleForAdoptionFixes = C),
      (l.isEligibleForLocalVideoCartTile = b),
      (l.isEligibleForOptimizationGuidancePill = v),
      (l.isEligibleForDeleteInterceptionExperiment = S),
      (l.isEligibleForPlaceholderScalingExperiment = R),
      (l.getMultiMediaAccordionButtonArm = L),
      (l.isEligibleForCartAnimation = E),
      (l.isEligibleForCropColumnDesign = k),
      (l.isEligibleForCropPreview = I),
      (l.isEligibleForMultiPreview = T),
      (l.isMediaRecommendationToastKilled = $),
      (l.isEligibleForMultiMediaThumbnail = P),
      (l.isEligibleForMultiMediaThumbnailUpload = N),
      (l.isEligibleForLocalUploadsAutoSelect = M),
      (l.isEligibleForVariantMapping = w),
      (l.isEligibleForPerVariantPlacements = O),
      (l.getMultiMediaAssetsFromMediaSourcingSpecType = B),
      (l.getSelectedMultiMediaWithSpecificType = W),
      (l.getAssetID = q),
      (l.isMMVariantMappingShadowModeEnabled = U));
  },
  98,
);
