__d(
  "AdsUEditorOmnichannelDeepLinkPrefillUtils",
  [
    "AdsAdgroupRecordAccessors",
    "AdsDataAtom",
    "AdsUEditorHostIDs",
    "AsyncTypedRequest",
    "FBLogger",
    "XAppAdsAppAEMv2VerificationControllerRouteBuilder",
    "getErrorSafe",
    "gkx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("requireDeferred")(
        "AdsUEditorAdgroupSetOmnichannelDeepLinksDataAction",
      ).__setRef("AdsUEditorOmnichannelDeepLinkPrefillUtils"),
      u = new Map();
    function c(e, t, n, o) {
      var a = JSON.stringify([e, t, n, o]),
        i = u.get(a);
      if (i != null) return i;
      var l = new (r("AsyncTypedRequest"))(
        r("XAppAdsAppAEMv2VerificationControllerRouteBuilder").buildUri({
          ad_account_id: e,
          app_id: t,
          platform: n,
          url: o,
        }),
      )
        .promisePayload()
        .then(function (e) {
          return e.deeplink_url_data_sources.ad_group != null;
        })
        .catch(function () {
          return (u.delete(a), !1);
        });
      return (u.set(a, l), l);
    }
    function d(e, t) {
      return e != null && t == null;
    }
    function m(t, n) {
      if (r("gkx")("6204")) {
        var o = r(
            "AdsAdgroupRecordAccessors",
          ).creative.omnichannel_link_spec.app.application_id.get(t),
          a = r("AdsAdgroupRecordAccessors").account_id.get(t),
          l = r("AdsAdgroupRecordAccessors").creative.omnichannel_link_spec.app
            .platform_specs,
          u = d(l.ios.get(t), l.ios.url.get(t)),
          m = d(l.android.get(t), l.android.url.get(t));
        if (!(o == null || a == null || (!u && !m))) {
          var p = t.id;
          (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            Promise.all([c(a, o, "GENERIC_IOS", n), c(a, o, "ANDROID", n)])
              .then(async function (e) {
                var t = e[0],
                  a = e[1];
                if (!(!t && !a)) {
                  var l = await s.load();
                  l.dispatch(
                    {
                      adgroupIDs: [p],
                      androidDeepLink: n,
                      hasChildAttachments: !1,
                      hostID: r("AdsUEditorHostIDs").EDITING,
                      iosDeepLink: n,
                      prefillAppID: o,
                      prefillWebURL: n,
                    },
                    {
                      line: "132",
                      module: "AdsUEditorOmnichannelDeepLinkPrefillUtils.js",
                      moduleID: i.id,
                    },
                  );
                }
              })
              .catch(function (e) {
                r("FBLogger")("ads_3co_deeplink_prefill")
                  .catching(r("getErrorSafe")(e))
                  .warn(
                    "Failed to prefill omnichannel deeplinks from the website URL",
                  );
              });
          });
        }
      }
    }
    l.prefillOmnichannelDeepLinksIfAssociated = m;
  },
  98,
);
