__d(
  "SignalsMCMEConversionDataManager",
  [
    "AsyncRequest",
    "AsyncTypedRequest",
    "XAdsEventsManagerCreateWebAppMCMEConversionControllerRouteBuilder",
    "XSignalsAdAccountWebAppMCMEConversionsStatsFetchControllerRouteBuilder",
    "XSignalsUpdateMCMEConversionControllerRouteBuilder",
    "XSignalsWebAppMCMEConversionFetchControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = r(
          "XAdsEventsManagerCreateWebAppMCMEConversionControllerRouteBuilder",
        ).buildUri({
          account_id: e.adAccountID,
          app_event_name: e.appEventName,
          application_id: e.applicationID,
          description: (t = e.description) != null ? t : void 0,
          name: e.name,
          pixel_event_name: e.pixelEventName,
          pixel_id: e.pixelID,
        });
      return new Promise(function (e, t) {
        new (r("AsyncRequest"))()
          .setURI(n)
          .setHandler(function (t) {
            return e(t.payload.mcme_conversion_id);
          })
          .setErrorHandler(function (e) {
            return t(e);
          })
          .setMethod("POST")
          .send();
      });
    }
    async function s(e) {
      var t,
        n,
        o = r(
          "XSignalsWebAppMCMEConversionFetchControllerRouteBuilder",
        ).buildUri({
          ad_account_id: e.adAccountID,
          include_archived: (t = e.includeArchived) != null ? t : void 0,
          mcme_conversion_id: (n = e.mcmeConversionID) != null ? n : void 0,
        }),
        a = await new (r("AsyncTypedRequest"))().setURI(o).exec();
      return a.payload.web_app_mcme_conversions.map(function (e) {
        var t = e.application,
          n = e.description,
          r = e.id,
          o = e.is_archived,
          a = e.name,
          i = e.pixel;
        return {
          application: {
            customEventType: t.custom_event_type,
            eventName: t.event_name,
            id: t.id,
            name: t.name,
            notice_message: t.notice_message,
            objectStoreUrls: t.object_store_urls,
            tooltip_message: t.tooltip_message,
          },
          description: n,
          id: r,
          isArchived: o,
          name: a,
          pixel: {
            customEventType: i.custom_event_type,
            eventName: i.event_name,
            id: i.id,
            name: i.name,
            rule: i.rule,
          },
        };
      });
    }
    async function u(e) {
      var t = r(
          "XSignalsAdAccountWebAppMCMEConversionsStatsFetchControllerRouteBuilder",
        ).buildUri({ ad_account_id: e }),
        n = await new (r("AsyncTypedRequest"))().setURI(t).exec();
      return n.payload;
    }
    function c(e) {
      var t = r("XSignalsUpdateMCMEConversionControllerRouteBuilder").buildUri({
        mcme_conversion_id: e.conversionID,
        new_description: e.metadata.description,
        new_name: e.metadata.name,
      });
      return new Promise(function (n, o) {
        new (r("AsyncRequest"))()
          .setURI(t)
          .setHandler(function () {
            return n(e.onSuccess && e.onSuccess());
          })
          .setErrorHandler(function (t) {
            return o(e.onFail && e.onFail(t));
          })
          .setMethod("POST")
          .send();
      });
    }
    function d(e, t, n) {
      var o = r("XSignalsUpdateMCMEConversionControllerRouteBuilder").buildUri({
        is_deletion: !0,
        mcme_conversion_id: e,
      });
      return new Promise(function (e, a) {
        new (r("AsyncRequest"))()
          .setURI(o)
          .setHandler(function () {
            return e(n && n());
          })
          .setErrorHandler(function (e) {
            return a(t && t(e));
          })
          .setMethod("POST")
          .send();
      });
    }
    ((l.createWebAppMCMEConversion = e),
      (l.loadWebAppMCMEConversionsByAdAccount = s),
      (l.loadWebAppMCMEConversionsStatsByAdAccount = u),
      (l.updateMCMEConversions = c),
      (l.deleteMCMEConversions = d));
  },
  98,
);
