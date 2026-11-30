__d(
  "AdsCreativeFlexPushUploadUtils",
  ["immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = e.inFlightVideoIDByUploaderKey;
      return n == null || !n.includes(t)
        ? e
        : babelHelpers.extends({}, e, {
            inFlightVideoIDByUploaderKey: n.filter(function (e) {
              return e !== t;
            }),
          });
    }
    function s(e, t) {
      return e.pushAdsSessionMap
        .filter(function (e) {
          var n = e.pushAdsSelectionMap;
          return n.some(function (e) {
            var n = e.pushMedia;
            return n.some(function (e) {
              return e.id === t;
            });
          });
        })
        .keySeq()
        .toArray();
    }
    function u(e, t) {
      var n, r;
      return (n =
        (r = e.savedPushMetadataByAdgroupID) == null
          ? void 0
          : r
              .filter(function (e) {
                var n = e.mediaIDs;
                return n.includes(t);
              })
              .valueSeq()
              .toArray()) != null
        ? n
        : [];
    }
    function c(e, t) {
      var n,
        r =
          (n = e.inFlightVideoIDByUploaderKey) == null
            ? void 0
            : n.filter(function (e, n) {
                return t == null || n === t;
              });
      return r == null || r.isEmpty() ? null : r;
    }
    function d(e) {
      return e.lastEndedPushUploads == null
        ? e
        : babelHelpers.extends({}, e, { lastEndedPushUploads: null });
    }
    function m(e, t) {
      var n,
        o,
        a = c(e, t);
      if (a == null) return d(e);
      var i = e.savedPushMetadataByAdgroupID,
        l = r("immutable").Set(a.valueSeq()),
        m = a
          .entrySeq()
          .map(function (t) {
            var n = t[0],
              r = t[1];
            return {
              droppedAdgroupIDs: s(e, r),
              savedPushMetadataToClear: u(e, r),
              uploaderKey: n,
              videoID: r,
            };
          })
          .toArray(),
        p = r("immutable").Set(
          m.flatMap(function (e) {
            var t = e.droppedAdgroupIDs;
            return t;
          }),
        );
      return babelHelpers.extends({}, e, {
        inFlightVideoIDByUploaderKey:
          (n = e.inFlightVideoIDByUploaderKey) == null
            ? void 0
            : n.filterNot(function (e, t) {
                return a.has(t);
              }),
        lastEndedPushUploads: m,
        pushAdsSessionMap: e.pushAdsSessionMap.filterNot(function (e, t) {
          return p.has(t);
        }),
        savedPushMetadataByAdgroupID:
          i == null
            ? void 0
            : i.filterNot(function (e) {
                var t = e.mediaIDs;
                return t.some(function (e) {
                  return l.has(e);
                });
              }),
        uploadFilesMap:
          (o = e.uploadFilesMap) == null
            ? void 0
            : o.filterNot(function (e, t) {
                return p.has(t);
              }),
      });
    }
    ((l.settleEncodedPushUpload = e), (l.dropPushSelectionsForEndedUpload = m));
  },
  98,
);
