__d(
  "AdsImageAspectRatioUtils",
  [
    "AdImageAspectRatioTypeSpecs",
    "AdImageSpecCropKeys",
    "AdsImageCoordinatesUtils",
    "AdsImageUtils",
    "immutable",
    "objectValues",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0.9,
      s = 1.3,
      u = 0.01,
      c = r("immutable").Map(
        r("objectValues")(r("AdImageSpecCropKeys")).map(function (e) {
          var t;
          return [e, (t = d(e)) != null ? t : 1 / 0];
        }),
      );
    function d(e) {
      switch (e) {
        case r("AdImageSpecCropKeys")["191x100"]:
          return 191 / 100;
        case r("AdImageSpecCropKeys")["100x72"]:
          return 100 / 72;
        case r("AdImageSpecCropKeys")["110x80"]:
          return 110 / 80;
        case r("AdImageSpecCropKeys")["400x150"]:
          return 400 / 150;
        case r("AdImageSpecCropKeys")["600x360"]:
          return 600 / 360;
        case r("AdImageSpecCropKeys")["254x94"]:
          return 254 / 94;
        case r("AdImageSpecCropKeys")["254x133"]:
          return 254 / 133;
        case r("AdImageSpecCropKeys")["254x143"]:
          return 254 / 143;
        case r("AdImageSpecCropKeys")["284x149"]:
          return 284 / 149;
        case r("AdImageSpecCropKeys")["398x208"]:
          return 398 / 208;
        case r("AdImageSpecCropKeys")["125x90"]:
          return 125 / 90;
        case r("AdImageSpecCropKeys")["320x50"]:
          return 320 / 50;
        case r("AdImageSpecCropKeys")["100x100"]:
          return 100 / 100;
        case r("AdImageSpecCropKeys")["600x600"]:
          return 600 / 600;
        case r("AdImageSpecCropKeys")["400x500"]:
          return 400 / 500;
        case r("AdImageSpecCropKeys")["300x400"]:
          return 300 / 400;
        case r("AdImageSpecCropKeys")["90x160"]:
          return 90 / 160;
        default:
          return null;
      }
    }
    function m(e, t) {
      return (
        t === void 0 && (t = 0.01),
        c
          .filter(function (n) {
            return Math.abs(e - n) <= t;
          })
          .keySeq()
          .toSet()
      );
    }
    function p(e) {
      switch (e) {
        case r("AdImageSpecCropKeys")["191x100"]:
          return "HORIZONTAL";
        case r("AdImageSpecCropKeys")["100x100"]:
          return "SQUARE";
        case r("AdImageSpecCropKeys")["90x160"]:
          return "FULLSCREEN_VERTICAL";
        case r("AdImageSpecCropKeys")["400x500"]:
          return "VERTICAL";
        case r("AdImageSpecCropKeys")["300x400"]:
          return "THREE_BY_FOUR";
        case r("AdImageSpecCropKeys").NO_CROP:
          return "ORIGINAL";
        default:
          return null;
      }
    }
    function _(e) {
      switch (e) {
        case "SQUARE":
          return r("AdImageSpecCropKeys")["100x100"];
        case "HORIZONTAL":
          return r("AdImageSpecCropKeys")["191x100"];
        case "FULLSCREEN_VERTICAL":
          return r("AdImageSpecCropKeys")["90x160"];
        case "VERTICAL":
          return r("AdImageSpecCropKeys")["400x500"];
        case "THREE_BY_FOUR":
          return r("AdImageSpecCropKeys")["300x400"];
        case "ORIGINAL":
          return r("AdImageSpecCropKeys").NO_CROP;
        default:
          return null;
      }
    }
    function f(e) {
      var t = _(e);
      return d(t);
    }
    function g(e, t, n) {
      var r,
        a = _(e),
        i = a != null ? d(a) : null;
      return a != null && i != null
        ? ((r = {}),
          (r[a.toString()] = o(
            "AdsImageCoordinatesUtils",
          ).calculateDefaultCoordinates(t, n, i)),
          r)
        : null;
    }
    function h(e, t, n) {
      var r = _(e),
        o = g(e, t, n),
        a = r != null ? (o == null ? void 0 : o[r]) : null;
      return a != null && v(e, a) ? o : null;
    }
    function y(e, t) {
      var n,
        r = _(e),
        o = t.get(e);
      return r != null && o != null && v(e, o.crop_values)
        ? ((n = {}), (n[r.toString()] = o.crop_values), n)
        : null;
    }
    function C(e, t, n) {
      var r = n.get(t),
        o = y(t, n);
      return (
        o != null && R(e) !== t && (r == null ? void 0 : r.is_safe_zone) === !0
      );
    }
    function b(e, t, n) {
      var r = n.get(t),
        o = y(t, n);
      return (
        o != null && R(e) !== t && (r == null ? void 0 : r.is_safe_zone) === !0
      );
    }
    function v(e, t) {
      var n,
        r,
        o = t[1][0] - t[0][0],
        a = t[1][1] - t[0][1],
        i = _(e),
        l = o / a,
        s = m(l),
        u = i != null && s.has(i),
        c = k(e),
        d = o >= ((n = c == null ? void 0 : c.minWarningWidth) != null ? n : 0),
        p =
          a >= ((r = c == null ? void 0 : c.minWarningHeight) != null ? r : 0);
      return u && d && p;
    }
    function S(e, t, n) {
      var r;
      return (
        n === void 0 && (n = 0.01),
        (r = m(e / t, n)
          .map(p)
          .filter(Boolean)
          .first()) != null
          ? r
          : null
      );
    }
    function R(e) {
      return S(e.width, e.height, u);
    }
    function L(t, n) {
      if (t <= 0 || n <= 0) return null;
      var r = t / n;
      return r >= e && r <= s
        ? "SQUARE"
        : r < e
          ? "FULLSCREEN_VERTICAL"
          : "HORIZONTAL";
    }
    function E(e) {
      return L(e.width, e.height);
    }
    function k(e) {
      return r("AdImageAspectRatioTypeSpecs")[e];
    }
    function I(e, t) {
      var n = t,
        r = t,
        o = d(e);
      return (
        o != null &&
          ((n = Math.round(t * Math.min(o, 1))),
          (r = Math.round(t / Math.max(o, 1)))),
        { width: n, height: r }
      );
    }
    function T(e) {
      return r("objectValues")(r("AdImageSpecCropKeys")).find(function (t) {
        return t === e;
      });
    }
    function D(e, t) {
      return [
        [0, 0],
        [e, t],
      ];
    }
    function x(e, t, n) {
      return e == null
        ? !1
        : o("AdsImageUtils").areCropsSimilar(e, D(t, n), {
            thresholdType: "pixel",
            thresholdX: 2,
            thresholdY: 2,
          });
    }
    function $(e, t) {
      if (t == null) return !0;
      if (e == null || Object.keys(t).length !== 1) return !1;
      var n = t[Object.keys(t)[0]];
      return x(n, e.width, e.height);
    }
    ((l.getAspectRatioFromCropKey = d),
      (l.getCropKeysFromAspectRatio = m),
      (l.getAspectRatioTypeFromCropKey = p),
      (l.getCropKeyFromAspectRatioType = _),
      (l.getAspectRatioFromType = f),
      (l.getCenterCropsForAspectRatioType = g),
      (l.getValidCenterCropsForAspectRatioType = h),
      (l.getValidSmartCropsForAspectRatioType = y),
      (l.isSmartCropBetterThanOriginal = C),
      (l.isSmartCropAvailable = b),
      (l.isAspectRatioTypeCropValid = v),
      (l.getAspectRatioTypeFromImage = R),
      (l.getVariantAspectRatioType = L),
      (l.getVariantAspectRatioTypeFromImage = E),
      (l.getAspectRatioTypeImageSpec = k),
      (l.getDimensionsFromCropKey = I),
      (l.getCropKeyFromString = T),
      (l.getImageOriginalCropValue = D),
      (l.isCropValueOriginal = x),
      (l.isImageUsingOriginalCrops = $));
  },
  98,
);
