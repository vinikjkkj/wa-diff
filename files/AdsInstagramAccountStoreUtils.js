__d(
  "AdsInstagramAccountStoreUtils",
  [
    "AdsBusinessInstagramAccountStore",
    "AdsLoadStateUtils_LEGACY",
    "AdsPageInstagramAccountStore_RELAY",
    "AdsPageStore",
    "adsStorePromiseAsyncGetForSyncStore",
    "getByPath",
    "gkx",
    "isEmpty",
    "isTruthy",
    "pickDefaultInstagramAccount",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (t, n) {
        return r("AdsBusinessInstagramAccountStore").get({
          legacy_account_id: t,
          business_id: n,
        });
      };
    async function u(e) {
      var t = await r("adsStorePromiseAsyncGetForSyncStore")(
        r("AdsBusinessInstagramAccountStore"),
        function () {
          return o(
            "AdsLoadStateUtils_LEGACY",
          ).fromLoadObjectTreatEmptyAsLoading(s(e));
        },
      );
      return r("getByPath")(t, ["data"]);
    }
    async function c(t, n, o) {
      if (!n || (e || (e = r("isEmpty")))(Object.values(o)))
        return Promise.resolve(Object.keys(o));
      var a = await u(t),
        i = new Set(
          a.map(function (e) {
            return e.id;
          }),
        );
      return Object.entries(o)
        .filter(function (e) {
          var t = e[0],
            n = e[1];
          return !i.has(n);
        })
        .map(function (e) {
          var t = e[0],
            n = e[1];
          return t;
        });
    }
    function d(e) {
      var t = r("AdsPageStore").getLoadObject(e).getValue();
      return (
        t != null &&
        t.business == null &&
        t.connected_instagram_account == null &&
        t.is_instagram_account_backed_page !== !0
      );
    }
    async function m(e) {
      return r("adsStorePromiseAsyncGetForSyncStore")(
        r("AdsPageStore"),
        function () {
          return r("AdsPageStore").get(e);
        },
      ).then(function (e) {
        return e.access_token;
      });
    }
    async function p(e) {
      return await r("adsStorePromiseAsyncGetForSyncStore")(
        r("AdsPageInstagramAccountStore_RELAY"),
        function () {
          return r("AdsPageInstagramAccountStore_RELAY").getAll(e);
        },
      );
    }
    async function _(t, n, o, a) {
      var i = await Promise.all([c(t, n, o), m(a)]),
        l = i[0],
        s = i[1];
      if ((e || (e = r("isEmpty")))(l))
        return {
          instagramAccountID: void 0,
          adgroupIDs: [],
          pageAccessToken: s,
        };
      var u = await f(a, s);
      return u
        ? {
            adgroupIDs: l,
            instagramAccountID: u.instagramAccountID,
            pageAccessToken: s,
          }
        : { adgroupIDs: [], instagramAccountID: void 0, pageAccessToken: s };
    }
    async function f(e, t) {
      var n = await Promise.all([p([e]), t != null ? t : m(e)]),
        o = n[0],
        a = n[1],
        i = o.get(e),
        l = r("pickDefaultInstagramAccount")(i);
      return {
        hasConnectedInstagramAccount: l.hasConnectedInstagramAccount,
        instagramAccountID: l.id,
        instagramAccountV2ID: l.id_v2,
        pageAccessToken: a,
        pairedInstagramAccountV2ID: l.paired_id_v2,
        threadsUserID: l.threads_user_id,
      };
    }
    async function g(e) {
      return r("adsStorePromiseAsyncGetForSyncStore")(
        r("AdsPageInstagramAccountStore_RELAY"),
        function () {
          return r("AdsPageInstagramAccountStore_RELAY").getAll(e);
        },
      ).then(function (e) {
        var t = new Map();
        return (
          e.forEach(function (e, n) {
            var o,
              a = r("getByPath")(
                e,
                ["page_backed_instagram_accounts", "data"],
                [],
              ),
              i = (o = a[0]) != null ? o : null;
            n && i && t.set(n, i);
          }),
          t
        );
      });
    }
    async function h(e) {
      return r("adsStorePromiseAsyncGetForSyncStore")(
        r("AdsPageInstagramAccountStore_RELAY"),
        function () {
          return r("AdsPageInstagramAccountStore_RELAY").getAll(e);
        },
      ).then(function (e) {
        var t = new Map();
        return (
          e.forEach(function (e, n) {
            var o = r("getByPath")(
              e,
              ["page_backed_threads_accounts", "data"],
              null,
            );
            n && o && t.set(n, o);
          }),
          t
        );
      });
    }
    async function y(e, t, n, o) {
      if (t && r("isTruthy")(o)) {
        var a = await u(e);
        if (
          a.some(function (e) {
            return e.id === o;
          })
        )
          return { needsInstagramAccount: !1 };
      }
      var i = await f(n),
        l = i.instagramAccountID,
        s = i.instagramAccountV2ID,
        c = i.pageAccessToken,
        d = i.pairedInstagramAccountV2ID;
      return r("isTruthy")(l)
        ? {
            instagramAccountID: l,
            instagramAccountV2ID: r("gkx")("9636") ? d : s,
            needsInstagramAccount: !0,
            pageAccessToken: c,
          }
        : {
            instagramAccountID: void 0,
            instagramAccountV2ID: void 0,
            needsInstagramAccount: !0,
            pageAccessToken: c,
          };
    }
    var C = {
        genDefaultInstagramAccountForPageAndAdgroups: _,
        genLoadedPageBackedInstagramAccountForPages: g,
        genDefaultInstagramAccountForReachFrequency: y,
        pickDefaultInstagramAccount: r("pickDefaultInstagramAccount"),
        genDefaultInstagramAccountForPage: f,
        genPageInstagramAccounts: p,
        genAdgroupsThatNeedNewInstagramAccount: c,
        genLoadedPageBackedThreadsAccountForPages: h,
        getAdsBusinessInstagramAccount: s,
        isPageBackedAccountTheOnlyIdentity: d,
      },
      b = C;
    l.default = b;
  },
  98,
);
