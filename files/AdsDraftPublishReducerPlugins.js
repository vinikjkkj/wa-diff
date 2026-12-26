__d(
  "AdsDraftPublishReducerPlugins",
  [
    "AdAsyncRequestStatus",
    "AdDraftPublishStatuses",
    "AdsCreativeFlexPushModelPublishUtils",
    "AdsDraftFragmentStore",
    "AdsDraftFragmentUtils",
    "AdsDraftPublishDataProvider",
    "AdsDraftPublishUIProviderActionType",
    "AdsPEFragmentSelectors",
    "AdsPEInstantDeleteActionFlux",
    "AdsStatusActionIDUtils",
    "Laminar",
    "adsDraftGetFragmentStatusesFromPublishResponse",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = ["campaign", "ad_set", "ad"],
      u = function (t) {
        var e = t.ad_object_id;
        return e;
      };
    function c(e) {
      var t = {};
      return (
        e.forEach(function (e) {
          return (t[e] = o("AdsPEFragmentSelectors").fragmentsByLevel[e]);
        }),
        t
      );
    }
    function d(e, t, n) {
      if (!(t != null && t.size)) return e;
      var o = e.fragments.withMutations(function (e) {
        s.forEach(function (o) {
          var a,
            i = (a = t.get(o)) != null ? a : [];
          i.forEach(function (t) {
            var a,
              i,
              l,
              s,
              u,
              c =
                (a = n[o]) == null || (a = a.get(t)) == null
                  ? void 0
                  : a.getValue();
            e.set(t, {
              action:
                (i = c == null ? void 0 : c.action) != null ? i : "modify",
              ad_object_id: t,
              ad_object_type: o,
              fragment_id:
                (l = c == null ? void 0 : c.fragmentID) != null ? l : "",
              status: r("AdAsyncRequestStatus").INITIAL,
              update_time:
                (s = (u = e.get(t)) == null ? void 0 : u.update_time) != null
                  ? s
                  : 0,
            });
          });
        });
      });
      return e.merge({ fragments: o });
    }
    function m(e, t) {
      var n = e.fragments.withMutations(function (e) {
        t.forEach(function (t) {
          var n = e.get(t.ad_object_id),
            r;
          if (n == null) r = !0;
          else {
            var a,
              i,
              l =
                ((a = n.update_time) != null ? a : 0) <
                ((i = t.update_time) != null ? i : 0),
              s =
                n.fragment_id === t.fragment_id ||
                (n.fragment_id === "" && t.fragment_id !== ""),
              u =
                o("AdsDraftFragmentUtils").PENDING_STATUSES.has(n.status) && s;
            r = l || u;
          }
          r && e.set(t.ad_object_id, t);
        });
      });
      return n === e.fragments ? e : e.merge({ fragments: n });
    }
    function p(e, t, n) {
      var a = r("adsDraftGetFragmentStatusesFromPublishResponse")(t),
        i = m(e, a);
      if (e === i) return i;
      var l = a.map(u),
        s = i.completedAdObjectIDs.union(
          a
            .filter(function (e) {
              return !o("AdsDraftFragmentUtils").PENDING_STATUSES.has(e.status);
            })
            .map(u),
        );
      return i.merge({
        requestedAdObjectIDs: i.requestedAdObjectIDs.subtract(l),
        pendingAdObjectIDs: i.pendingAdObjectIDs.union(l).subtract(s),
        completedAdObjectIDs: s,
        publishID: t.async_request_set_id,
        draftID: n,
      });
    }
    var _ = {
        reduce: function (t, n) {
          var e = n.draft,
            o = r("AdsDraftPublishDataProvider")
              .getInitialState()
              .merge({ fragments: t.fragments }),
            a = e.publish_status,
            i = a == null ? void 0 : a.status;
          return i != null && i === r("AdDraftPublishStatuses").IN_PROGRESS
            ? p(o, a, e.id)
            : o;
        },
      },
      f = {
        reduce: (e = o("Laminar")).withFluxSelectors(c(s), function (e, t, n) {
          var r,
            o,
            a = t.selection,
            i = s.flatMap(function (e) {
              var t, n;
              return (t =
                a == null || (n = a.get(e)) == null ? void 0 : n.toArray()) !=
                null
                ? t
                : [];
            }),
            l = (r = e.publishID) != null ? r : t.fakePublishID,
            u = (o = e.draftID) != null ? o : t.draftID;
          return i.length === 0
            ? e.merge({ publishID: l, draftID: u })
            : d(e, a, n).merge({
                requestedAdObjectIDs: e.requestedAdObjectIDs.subtract(i),
                pendingAdObjectIDs: e.pendingAdObjectIDs.union(i),
                completedAdObjectIDs: e.completedAdObjectIDs.subtract(i),
                publishID: l,
                draftID: u,
              });
        }),
      },
      g = {
        reduce: function (t, n) {
          if (!n.asyncRequestSetID || t.pendingAdObjectIDs.size === 0) return t;
          var e = t;
          return (
            (e = e.set(
              "requestMetadata",
              e.requestMetadata.set(n.asyncRequestSetID, {
                object_creation_source: n.object_creation_source,
                immediate: n.immediate,
              }),
            )),
            (t.publishID == null || n.fakePublishID === t.publishID) &&
              (e = e.set("publishID", n.asyncRequestSetID)),
            e
          );
        },
      },
      h = {
        reduce: function (t, n) {
          var e = n.draftID,
            r = n.response;
          return r ? p(t, r, e) : t;
        },
      };
    function y(e) {
      var t = r("immutable").Set(),
        n = function () {
          if (i.ad_object_type !== "ad") return 0;
          var e = r("AdsDraftFragmentStore").getCached(i.fragment_id);
          if (e == null || !e.values) return 0;
          var n = e.values.find(function (e) {
            return e.field === "creative";
          });
          if (!n) return 0;
          var a = o(
            "AdsCreativeFlexPushModelPublishUtils",
          ).getPushMetadataIdsFromJSONString(n.new_value);
          if (a.length === 0) return 0;
          var l = o(
              "AdsCreativeFlexPushModelPublishUtils",
            ).getPushMetadataIdsFromJSONString(n.old_value),
            s = o(
              "AdsCreativeFlexPushModelPublishUtils",
            ).countNetNewPushMetadataIds(a, l);
          if (s > 0) {
            var u = new Set(l),
              c = a.filter(function (e) {
                return !u.has(e);
              });
            t = t.union(r("immutable").Set(c));
          }
        },
        a;
      for (var i of e) a = n();
      return t;
    }
    var C = {
      reduce: function (t, n) {
        var e = n.response;
        if (!e) return t;
        var o = r("adsDraftGetFragmentStatusesFromPublishResponse")(e),
          a = m(t, o),
          i = o.map(u),
          l = a.requestedAdObjectIDs.subtract(i),
          s = a.pendingAdObjectIDs.subtract(i),
          c = y(o);
        return l.size + s.size
          ? a.merge({
              requestedAdObjectIDs: l,
              pendingAdObjectIDs: s,
              completedAdObjectIDs: a.completedAdObjectIDs.union(i),
              publishID: e.async_request_set_id,
              pushMetadataIds: c,
            })
          : r("AdsDraftPublishDataProvider")
              .getInitialState()
              .merge({
                fragments: a.fragments,
                pushMetadataIds: c,
                completedRequestMetadata: a.requestMetadata.filter(
                  function (t, n) {
                    return n === String(e.async_request_set_id);
                  },
                ),
              });
      },
    };
    function b(e, t, n, r) {
      var o = s.flatMap(function (e) {
        var n, r;
        return (n =
          t == null || (r = t.get(e)) == null ? void 0 : r.toArray()) != null
          ? n
          : [];
      });
      return o.length === 0
        ? e
        : d(e, t, n).merge({
            requestedAdObjectIDs: e.requestedAdObjectIDs.union(o),
            lastActionType: r != null ? r : e.lastActionType,
          });
    }
    var v = {
        reduce: e.withFluxSelectors(c(["ad"]), function (e, t, n) {
          var a,
            i = r("immutable").Map(
              ((a = {}),
              (a.ad = r("immutable").OrderedSet(
                o("AdsStatusActionIDUtils").getAdgroupStatusActionIDs(t),
              )),
              a),
            );
          return b(e, i, n, r("AdsDraftPublishUIProviderActionType").PUBLISH);
        }),
      },
      S = {
        reduce: e.withFluxSelectors(c(["ad_set"]), function (e, t, n) {
          var o,
            a = t.campaignIDs,
            i = r("immutable").Map(
              ((o = {}), (o.ad_set = r("immutable").OrderedSet(a)), o),
            );
          return b(e, i, n, r("AdsDraftPublishUIProviderActionType").PUBLISH);
        }),
      },
      R = {
        reduce: e.withFluxSelectors(c(["campaign"]), function (e, t, n) {
          var a,
            i = r("immutable").Map(
              ((a = {}),
              (a.campaign = r("immutable").OrderedSet(
                o("AdsStatusActionIDUtils").getCampaignGroupStatusActionIDs(t),
              )),
              a),
            );
          return b(e, i, n, r("AdsDraftPublishUIProviderActionType").PUBLISH);
        }),
      },
      L = {
        reduce: e.withFluxSelectors(
          c(["campaign", "ad_set"]),
          function (e, t, n) {
            var o,
              a = t.campaignGroupIDs,
              i = t.campaignIDs,
              l = r("immutable").Map(
                ((o = {}),
                (o.campaign = r("immutable").OrderedSet(a)),
                (o.ad_set = r("immutable").OrderedSet(i)),
                o),
              );
            return b(e, l, n, r("AdsDraftPublishUIProviderActionType").PUBLISH);
          },
        ),
      },
      E = {
        reduce: e.withFluxSelectors(c(s), function (e, t, n) {
          var o,
            a,
            i = t.actionType,
            l = t.adgroupIDs,
            s = t.campaignGroupIDs,
            u = t.campaignIDs,
            c = (a = r("immutable")).Map(
              ((o = {}),
              (o.campaign = a.OrderedSet(s)),
              (o.ad_set = a.OrderedSet(u)),
              (o.ad = a.OrderedSet(l)),
              o),
            ),
            d =
              i === r("AdsPEInstantDeleteActionFlux").actionType
                ? r("AdsDraftPublishUIProviderActionType").DELETE
                : r("AdsDraftPublishUIProviderActionType").PUBLISH;
          return b(e, c, n, d);
        }),
      };
    ((l.CurrentDraftLoadedReducerPlugin = _),
      (l.PublishRequestedReducerPlugin = f),
      (l.PublishResponseReducerPlugin = g),
      (l.PublishInProgressReducerPlugin = h),
      (l.PublishEndReducerPlugin = C),
      (l.AdgroupInstantPublishReducerPlugin = v),
      (l.CampaignInstantPublishReducerPlugin = S),
      (l.CampaignGroupInstantPublishReducerPlugin = R),
      (l.SplitTestInstantPublishReducerPlugin = L),
      (l.BatchInstantPublishReducerPlugin = E));
  },
  98,
);
