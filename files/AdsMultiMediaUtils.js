__d(
  "AdsMultiMediaUtils",
  [
    "$InternalEnum",
    "AdsCreativeMediaSourcingSpecTypes.flow",
    "gkx",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "VIDEO_THUMBNAIL";
    function s(t, n, r) {
      return t === "multi_media" && n === e && typeof r == "string" && r !== "";
    }
    function u(e) {
      var t = new Map();
      for (var n of e != null ? e : []) {
        var a,
          i = n == null ? void 0 : n.hash,
          l = n == null ? void 0 : n.source_video_id;
        n == null ||
          i == null ||
          l == null ||
          !s(n.source, n.creation_source, l) ||
          t.set(i, {
            actionMetadata:
              n.action_metadata === "DEFAULT" ? "DEFAULT" : "MANUAL",
            creationSource: n.creation_source,
            imageUrl: n.url,
            optInStatus:
              (a = n.opt_in_status) != null
                ? a
                : o("AdsCreativeMediaSourcingSpecTypes.flow")
                    .RelatedMediaOptInStatusSpecType.OPT_IN,
            sourceVideoID: l,
          });
      }
      return r("immutable").Map(t);
    }
    var c = n("$InternalEnum").Mirrored(["HEADLINE", "DESCRIPTION", "MESSAGE"]);
    function d(e, t) {
      var n, r, o, a, i, l;
      return t === c.HEADLINE
        ? (n =
            (r = e.creative) == null ||
            (r = r.media_sourcing_spec) == null ||
            (r = r.titles) == null
              ? void 0
              : r.map(function (e) {
                  var t;
                  return (t = e == null ? void 0 : e.text) != null ? t : "";
                })) != null
          ? n
          : []
        : t === c.DESCRIPTION
          ? (o =
              (a = e.creative) == null ||
              (a = a.media_sourcing_spec) == null ||
              (a = a.descriptions) == null
                ? void 0
                : a.map(function (e) {
                    var t;
                    return (t = e == null ? void 0 : e.text) != null ? t : "";
                  })) != null
            ? o
            : []
          : t === c.MESSAGE
            ? (i =
                (l = e.creative) == null ||
                (l = l.media_sourcing_spec) == null ||
                (l = l.bodies) == null
                  ? void 0
                  : l.map(function (e) {
                      var t;
                      return (t = e == null ? void 0 : e.text) != null ? t : "";
                    })) != null
              ? i
              : []
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function m(e, t) {
      var n, r, o, a, i, l;
      return t === c.HEADLINE
        ? (n =
            (r = e.creative) == null ||
            (r = r.media_sourcing_spec) == null ||
            (r = r.titles) == null
              ? void 0
              : r.map(function (e) {
                  var t;
                  return {
                    text: (t = e == null ? void 0 : e.text) != null ? t : "",
                    asset_source: e == null ? void 0 : e.asset_source,
                  };
                })) != null
          ? n
          : []
        : t === c.DESCRIPTION
          ? (o =
              (a = e.creative) == null ||
              (a = a.media_sourcing_spec) == null ||
              (a = a.descriptions) == null
                ? void 0
                : a.map(function (e) {
                    var t;
                    return {
                      text: (t = e == null ? void 0 : e.text) != null ? t : "",
                      asset_source: null,
                    };
                  })) != null
            ? o
            : []
          : t === c.MESSAGE
            ? (i =
                (l = e.creative) == null ||
                (l = l.media_sourcing_spec) == null ||
                (l = l.bodies) == null
                  ? void 0
                  : l.map(function (e) {
                      var t;
                      return {
                        text:
                          (t = e == null ? void 0 : e.text) != null ? t : "",
                        asset_source: e == null ? void 0 : e.asset_source,
                      };
                    })) != null
              ? i
              : []
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    var p = n("$InternalEnum").Mirrored([
      "SELECT_MEDIA",
      "EDIT",
      "NONE",
      "REMOVE",
    ]);
    function _(e, t, n, r) {
      return e === p.SELECT_MEDIA
        ? t
        : e === p.EDIT
          ? n
          : e === p.NONE
            ? function () {}
            : e === p.REMOVE
              ? r
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function f(e) {
      var t,
        n,
        r,
        o =
          (t = e.creative) == null || (t = t.media_sourcing_spec) == null
            ? void 0
            : t.titles,
        a =
          (n = e.creative) == null || (n = n.media_sourcing_spec) == null
            ? void 0
            : n.descriptions,
        i =
          (r = e.creative) == null || (r = r.media_sourcing_spec) == null
            ? void 0
            : r.bodies;
      return (
        (o != null && o.length > 1) ||
        (a != null && a.length > 1) ||
        (i != null && i.length > 1)
      );
    }
    function g(e) {
      var t, n;
      if (e == null) return !1;
      var r = (t = e.images) != null ? t : [],
        o = (n = e.videos) != null ? n : [];
      return (
        r.some(function (e) {
          return (e == null ? void 0 : e.destination_customizations) != null;
        }) ||
        o.some(function (e) {
          return (e == null ? void 0 : e.destination_customizations) != null;
        })
      );
    }
    function h() {
      return r("gkx")("8666");
    }
    function y(e, t) {
      return !e || t !== !0 ? !1 : r("gkx")("8321");
    }
    function C(e) {
      return e === "silent" ? r("gkx")("474") : r("gkx")("583");
    }
    function b(e) {
      return e === "silent" ? r("gkx")("15575") : r("gkx")("15743");
    }
    ((l.V2I_STILL_CREATION_SOURCE = e),
      (l.isV2IStillRow = s),
      (l.getV2IStillsFromImages = u),
      (l.MultiMediaTextType = c),
      (l.getMultiTextDataFromAdgroup = d),
      (l.getMultiTextSpecsFromAdgroup = m),
      (l.MultiMediaButtonType = p),
      (l.getButtonOnClick = _),
      (l.hasMultiTextInMSS = f),
      (l.hasDestinationCustomizations = g),
      (l.shouldClearDestinationCustomizations = h),
      (l.isEligibleForPerMediaOptOut = y),
      (l.isPrimaryMediaDestinationCustomizationEnabled = C),
      (l.isPrimaryMediaTextCustomizationEnabled = b));
  },
  98,
);
