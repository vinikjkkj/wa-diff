__d(
  "AdsWebsiteOptimizationUtil",
  [
    "AdsCampaignRecordAccessors",
    "AdsEventsManagerCustomConversionDisplayUtils",
    "AdsMutators",
    "SignalsUnifiedStandardEventsUtils",
    "SignalsWebsiteOptimizableConversionBaseTypeEnum",
    "adsCampaignOfflineCustomConversion",
    "adsCampaignPixelCustomConversion",
    "getByPath",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = t.conversionCategory,
        r = t.eventName,
        a = t.pixelID,
        i =
          r != null &&
          !o(
            "SignalsUnifiedStandardEventsUtils",
          ).isStandardEventByDataSourceType(r, "PIXEL");
      (i && r != null && (e.custom_event_str = r),
        (e.pixel_id = a),
        (e.custom_event_type = n));
    }
    function s() {
      return [
        "custom_conversion_id",
        "custom_event_type",
        "pixel_id",
        "pixel_rule",
      ];
    }
    function u(e) {
      var t;
      return o("AdsMutators").chain(
        (t = r("AdsCampaignRecordAccessors")).promoted_object
          .custom_conversion_id.delete,
        o("adsCampaignOfflineCustomConversion").deleteOfflineCustomConversionID,
        o("adsCampaignPixelCustomConversion").deletePixelCustomConversionID,
        t.promoted_object.custom_event_type.delete,
        t.promoted_object.pixel_id.delete,
        t.promoted_object.value_semantic_type.delete,
        t.promoted_object.pixel_rule.delete,
        t.promoted_object.pixel_aggregation_rule.delete,
        t.promoted_object.retention_days.delete,
      )(e);
    }
    function c(e, t) {
      if (t != null) {
        var n = o(
          "AdsEventsManagerCustomConversionDisplayUtils",
        ).getPostConversionInfoFromAdvancedRule(t);
        if (n != null) {
          var r = n.intention,
            a = n.mainEvent,
            i = n.postConversionEvent;
          o(
            "SignalsUnifiedStandardEventsUtils",
          ).isStandardEventByDataSourceType(a, "PIXEL") ||
            (e.custom_event_str = a);
          var l = {
            post_conversion_attribute: r === "DRIVE" ? "POSITIVE" : "NEGATIVE",
            post_conversion_event_name: i,
          };
          e.post_conversions = [l];
        }
      }
    }
    function d(e, t, n, r, o) {
      if (!t) return null;
      var a = e.pixel_id,
        i = r;
      return (
        e.lead_ads_offsite_conversion_type === "clo" && (i = null),
        a != null ? String(a) : o != null ? o : n.get("selectedPixelID") || i
      );
    }
    function m(t, n) {
      var a = {},
        i = t.advancedRule,
        l = t.canAdAccountAccessPixel,
        s = t.conversionCategory,
        u = t.eventName,
        d = t.eventSourceType,
        m = t.id,
        _ = t.offsiteSignalContainerID,
        f = t.pixelID;
      switch (t.conversionType) {
        case r("SignalsWebsiteOptimizableConversionBaseTypeEnum").EVENT:
          return t.isSharedEvent && t.eventNameID != null
            ? ((a.offsite_conversion_event_id = t.eventNameID), a)
            : (e(a, { conversionCategory: s, eventName: u, pixelID: f }),
              p(a, n));
        case r("SignalsWebsiteOptimizableConversionBaseTypeEnum")
          .CUSTOM_CONVERSION:
          (l === !0 &&
            d !== "multiple_sources" &&
            ((a.pixel_id = f != null ? f : _ != null ? _ : null),
            (a.custom_event_type = s),
            t.rule != null && (a.pixel_rule = t.rule),
            c(a, i)),
            (a.custom_conversion_id = m));
          break;
        case r("SignalsWebsiteOptimizableConversionBaseTypeEnum")
          .PCO_MCME_CONVERSION: {
          var g = t.id,
            h = t.mainConversionEvent,
            y = t.postConversionAttribute,
            C = t.postConversionEvent;
          if (
            ((a.pixel_id = f != null ? f : _ != null ? _ : null),
            (a.custom_event_type = s),
            h == null)
          )
            return a;
          o(
            "SignalsUnifiedStandardEventsUtils",
          ).isStandardEventByDataSourceType(h, "PIXEL") ||
            (a.custom_event_str = h);
          var b = {
            post_conversion_attribute: y,
            post_conversion_event_name: C,
          };
          ((a.post_conversions = [b]), (a.mcme_conversion_id = g));
          break;
        }
        case r("SignalsWebsiteOptimizableConversionBaseTypeEnum").FUNNEL_PAIR: {
          if (t.isSharedEvent && t.eventNameID != null)
            return ((a.offsite_conversion_event_id = t.eventNameID), a);
          (e(a, { conversionCategory: s, eventName: u, pixelID: f }),
            (a = p(a, n)),
            (a.multi_event_product = t.multiEventProduct));
          break;
        }
        case r("SignalsWebsiteOptimizableConversionBaseTypeEnum")
          .SEQUENCED_EVENT: {
          if (t.isSharedEvent && t.eventNameID != null)
            return ((a.offsite_conversion_event_id = t.eventNameID), a);
          (e(a, { conversionCategory: s, eventName: u, pixelID: f }),
            (a = p(a, n)),
            (a.multi_event_product = t.multiEventProduct),
            (a.anchor_event_config = t.anchorEventConfig),
            (a.multi_event_conversion_info = t.multiEventConversionInfo));
          break;
        }
        default:
          return a;
      }
      return a;
    }
    function p(e, t) {
      if (t == null) return e;
      var n = t.isPartnerSourcesSelected,
        r = t.productSetID;
      return n ? (r == null ? {} : ((e.product_set_id = r), e)) : e;
    }
    function _(e, t) {
      var n,
        o = t.custom_conversion_id,
        a = o
          ? (n = e.find(function (e) {
              return e.id === o;
            })) == null
            ? void 0
            : n.pixelID
          : r("getByPath")(t, ["pixel_id"]);
      return a
        ? e.filter(function (e) {
            return (
              e.pixelID === a ||
              (e.pixelID == null && e.offsiteSignalContainerID === a)
            );
          })
        : [];
    }
    ((l.getPixelPromotedObjectFields = s),
      (l.resetPixelOptimizationFields = u),
      (l.getSignalsConversionTypeaheadSelectedPixelID = d),
      (l.getUnifiedWebsitePromotedObject = m),
      (l.getWebsiteConversionsByPromotedObject = _));
  },
  98,
);
