__d(
  "AdsDraftPublishUIPublishDataTriggerReducerPlugin",
  [
    "AdAsyncRequestStatus",
    "AdsDraftClearRecentlyPublishedDataAction",
    "AdsDraftDraftPublishInitProgressDataAction",
    "AdsDraftPublishUIProviderActionType",
    "AdsNewIDs",
    "FBLogger",
    "PowerEditorConfig.experimental",
    "clearTimeout",
    "fakeProgress",
    "getByPath",
    "isValidID",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return r("getByPath")(
        r("PowerEditorConfig.experimental"),
        ["config", "DRAFT", e],
        t,
      );
    }
    var s = e("PUBLISH_INIT_TIME", 750),
      u = e("PUBLISH_REALTIME_UPDATE_TIMEOUT", 3e4),
      c = e("PUBLISH_END_DURATION", 3e4),
      d = null,
      m = null,
      p = {
        reduce: function (t, n) {
          var e,
            a = n.completedAdObjectIDs,
            l = n.fragments,
            p = n.lastActionType,
            _ = n.pendingAdObjectIDs,
            f = n.publishID,
            g = n.requestedAdObjectIDs,
            h = _.size + g.size,
            y = a.size + h,
            C = t.initComplete || r("isValidID")(f),
            b = l.valueSeq(),
            v = b.some(function (e) {
              return (
                o("AdsNewIDs").isNewNegativeID(e.fragment_id) ||
                e.fragment_id === ""
              );
            });
          if (
            (v &&
              r("FBLogger")("ads", "draft_publish_invalid_fragments").warn(
                "Added invalid fragments to the publish status map in AdsDraftPublishDataProvider.",
              ),
            C === t.initComplete &&
              y === t.totalCount &&
              h === t.processingCount)
          )
            return t;
          if (y === 0) {
            var S;
            return (
              (S = d) == null || S.stop(),
              r("clearTimeout")(m),
              (m = r("setTimeout")(function () {
                r("AdsDraftClearRecentlyPublishedDataAction").dispatch(
                  {},
                  {
                    line: "92",
                    module:
                      "AdsDraftPublishUIPublishDataTriggerReducerPlugin.js",
                    moduleID: i.id,
                  },
                );
              }, c)),
              t.merge({
                lastActionType: null,
                initComplete: !1,
                progress: 0,
                processingCount: 0,
                totalCount: 0,
              })
            );
          }
          var R = t.recentlyPublishedIDs;
          p !== r("AdsDraftPublishUIProviderActionType").DELETE &&
            (R = t.recentlyPublishedIDs.union(
              a.filter(function (e) {
                var t;
                return (
                  ((t = l.get(e)) == null ? void 0 : t.status) ===
                  r("AdAsyncRequestStatus").SUCCESS
                );
              }),
            ));
          var L = ((C ? 1 : 0) + a.size) / (y + 1);
          return (
            (e = d) == null || e.stop(),
            (d = r("fakeProgress")((C ? u : s) / 1e3, function (e) {
              return r("AdsDraftDraftPublishInitProgressDataAction").dispatch(
                { progress: L + e / (y + 1) },
                {
                  line: "124",
                  module: "AdsDraftPublishUIPublishDataTriggerReducerPlugin.js",
                  moduleID: i.id,
                },
              );
            })),
            t.merge({
              lastActionType: p,
              initComplete: C,
              progress: L,
              processingCount: h,
              recentlyPublishedIDs: R,
              totalCount: y,
            })
          );
        },
      },
      _ = p;
    l.default = _;
  },
  98,
);
