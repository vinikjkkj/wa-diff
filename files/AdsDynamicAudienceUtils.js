__d(
  "AdsDynamicAudienceUtils",
  [
    "fbt",
    "AdsAPIObjectives",
    "AdsDynamicAudienceDraft",
    "AdsDynamicAudienceDraftBookingWindow",
    "AdsDynamicAudienceDraftEvent",
    "AdsDynamicAudienceDraftSaveState",
    "AdsDynamicAudienceDraftUpsell",
    "AdsDynamicAudienceEventRestriction",
    "AdsDynamicTargetingCategories",
    "AdsPixelConversionStandardEvents",
    "AdsReadonlyRecordUtils",
    "AdsUEditorHostIDs",
    "CatalogVertical",
    "DateConsts",
    "DynamicAdsContentType",
    "DynamicAdsContentTypes$FbtEnum",
    "DynamicAdsContentTypesCapitalized$FbtEnum",
    "DynamicAdsVerticalToContentType",
    "DynamicContentTypeToCatalogVertical",
    "ExternalEventSourceTypes",
    "FBLogger",
    "SupportedEventsForContentType",
    "adsDynamicCampaignHasUpsellDynamicAudience",
    "adsObserveRuntimeType",
    "immutable",
    "intlList",
    "isEmpty",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = 180 * o("DateConsts").SEC_PER_DAY,
      c = 30,
      d = c * o("DateConsts").SEC_PER_DAY;
    function m() {
      return c;
    }
    function p() {
      return o(
        "AdsDynamicAudienceDraftBookingWindow",
      ).makeAdsDynamicAudienceDraftBookingWindow({
        enabled: !1,
        min_seconds: 0,
        max_seconds: d,
      });
    }
    function _(e, t, n, a, i) {
      var l = p();
      return o("AdsDynamicAudienceDraft").makeAdsDynamicAudienceDraft({
        booking_window: l,
        event_source_group_creation_in_progress: !1,
        event_source_group_id: null,
        event_sources: e,
        exclusions: t,
        inclusions: n,
        is_excluded_dynamic_audience: a,
        restrict_to_set_id: null,
        state: r("AdsDynamicAudienceDraftSaveState").UNPUBLISHED,
        preconfigured_options: { preset_type: i, upsell: k() },
      });
    }
    function f(e) {
      return o("AdsDynamicAudienceDraftEvent").makeAdsDynamicAudienceDraftEvent(
        {
          content_type: $(e),
          event_type: "Purchase",
          min_event_count: 1,
          restriction_type: r("AdsDynamicAudienceEventRestriction").IN_THE_PAST,
          max_seconds: d,
          min_seconds: 0,
        },
      );
    }
    function g(e, t) {
      var n = f(e),
        o = E(e, n),
        a = R(e, n);
      return _(
        t,
        o,
        a,
        !1,
        b(e, r("AdsDynamicTargetingCategories").RETARGETING),
      );
    }
    function h(e) {
      return (
        e === r("CatalogVertical").FLIGHTS ||
        e === r("CatalogVertical").HOTELS ||
        e === r("CatalogVertical").DESTINATIONS
      );
    }
    function y(e) {
      return (
        e === r("CatalogVertical").VEHICLE_OFFERS ||
        e === r("CatalogVertical").VEHICLES ||
        e === r("CatalogVertical").AUTOMOTIVE_MODELS
      );
    }
    function C(e) {
      switch (e) {
        case r("CatalogVertical").FLIGHTS:
        case r("CatalogVertical").HOTELS:
        case r("CatalogVertical").DESTINATIONS:
          return "TRAVEL";
        case r("CatalogVertical").VEHICLES:
          return "VEHICLE";
        case r("CatalogVertical").VEHICLE_OFFERS:
          return "VEHICLE_OFFER";
        case r("CatalogVertical").AUTOMOTIVE_MODELS:
          return "AUTOMOTIVE_MODEL";
        case r("CatalogVertical").HOME_LISTINGS:
          return "HOME_LISTING";
        case r("CatalogVertical").MEDIA_TITLES:
          return "MEDIA_TITLE";
        case r("CatalogVertical").COMMERCE:
        default:
          return "PRODUCT";
      }
    }
    function b(e, t, n, o) {
      if (t === r("AdsDynamicTargetingCategories").PROSPECTING) {
        if (
          n !== r("AdsAPIObjectives").PRODUCT_CATALOG_SALES ||
          o !== r("AdsUEditorHostIDs").CREATION
        )
          return "EMPTY_AUDIENCE";
        if (h(e)) return "PURCHASED_AUDIENCE";
        if (y(e)) return "CUSTOM_AUDIENCE";
      }
      return "CUSTOM_AUDIENCE";
    }
    function v(e, t, n, o) {
      var a = f(e),
        i = E(e, a);
      return _(
        t,
        r("immutable").List(),
        i,
        !0,
        b(e, r("AdsDynamicTargetingCategories").PROSPECTING, n, o),
      );
    }
    function S(e) {
      return _(
        e,
        r("immutable").List(),
        r("immutable").List(),
        !0,
        "EMPTY_AUDIENCE",
      );
    }
    function R(e, t) {
      switch (e) {
        case r("CatalogVertical").VEHICLES:
          return r("immutable").List([
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Search",
            }),
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "ViewContent",
            }),
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "AddToWishlist",
            }),
          ]);
        case r("CatalogVertical").DESTINATIONS:
        case r("CatalogVertical").FLIGHTS:
        case r("CatalogVertical").HOTELS:
          return r("immutable").List([
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Search",
            }),
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "ViewContent",
            }),
          ]);
        default:
          return r("immutable").List();
      }
    }
    function L(e, t) {
      switch (e) {
        case r("CatalogVertical").MEDIA_TITLES:
          return r("immutable").List();
        case r("CatalogVertical").VEHICLES:
        case r("CatalogVertical").VEHICLE_OFFERS:
          return r("immutable").List([
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Lead",
            }),
          ]);
        case r("CatalogVertical").DESTINATIONS:
        case r("CatalogVertical").FLIGHTS:
        case r("CatalogVertical").HOTELS:
          return r("immutable").List([
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Purchase",
            }),
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "ViewContent",
            }),
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Search",
            }),
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "InitiateCheckout",
            }),
          ]);
        default:
          return r("immutable").List();
      }
    }
    function E(e, t) {
      switch (e) {
        case r("CatalogVertical").MEDIA_TITLES:
          return r("immutable").List();
        case r("CatalogVertical").VEHICLES:
        case r("CatalogVertical").VEHICLE_OFFERS:
          return r("immutable").List([
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Lead",
            }),
          ]);
        case r("CatalogVertical").DESTINATIONS:
        case r("CatalogVertical").FLIGHTS:
        case r("CatalogVertical").HOTELS:
          return r("immutable").List([
            o("AdsReadonlyRecordUtils").updateReadonly(t, {
              event_type: "Purchase",
            }),
          ]);
        default:
          return r("immutable").List();
      }
    }
    function k() {
      return o(
        "AdsDynamicAudienceDraftUpsell",
      ).makeAdsDynamicAudienceDraftUpsell({ enabled: !1, max_seconds: d });
    }
    function I(e) {
      return (
        o("adsObserveRuntimeType").adsObserveEnumValue(
          "enum_value:dynamic_ads_content_type",
          "DynamicAdsContentTypeType",
          r("DynamicAdsContentType"),
          r("DynamicAdsVerticalToContentType")[e],
        ),
        r("DynamicAdsVerticalToContentType")[e]
      );
    }
    function T(e, t) {
      switch (e) {
        case r("CatalogVertical").AUTOMOTIVE_MODELS:
          return ["automotive_model"];
        case r("CatalogVertical").DESTINATIONS:
        case r("CatalogVertical").FLIGHTS:
        case r("CatalogVertical").HOTELS:
          return ["hotel", "flight", "destination"];
        case r("CatalogVertical").HOME_LISTINGS:
          return ["home_listing"];
        case r("CatalogVertical").VEHICLES:
          return ["vehicle"];
        case r("CatalogVertical").VEHICLE_OFFERS:
          return ["vehicle_offer"];
        case r("CatalogVertical").MEDIA_TITLES:
          return ["media_title"];
        case r("CatalogVertical").LOCAL_SERVICE_BUSINESSES:
          return [t ? "product" : "local_service_business"];
        default:
          return [];
      }
    }
    function D(e) {
      return r("SupportedEventsForContentType")[e];
    }
    function x(e, t) {
      var n = D(t),
        r = e.inclusions
          .concat(e.exclusions)
          .filter(function (e) {
            return e.content_type === t;
          })
          .map(function (e) {
            return e.event_type;
          }),
        o = n.filter(function (e) {
          return !r.contains(e);
        });
      return o.length === 0 ? n[0] : o[0];
    }
    function $(e) {
      if (
        !Object.prototype.hasOwnProperty.call(
          r("DynamicAdsVerticalToContentType"),
          e,
        )
      )
        throw r("FBLogger")("dpa").mustfixThrow(
          "vertical %s does not have an associated content type",
        );
      return r("DynamicAdsVerticalToContentType")[e];
    }
    function P(e) {
      return r("DynamicContentTypeToCatalogVertical")[e];
    }
    function N(e, t, n) {
      var a = w(e, t, n);
      return a.length === 0
        ? null
        : o("AdsDynamicAudienceDraftEvent").makeAdsDynamicAudienceDraftEvent({
            content_type: a[0].contentType,
            event_type: a[0].eventType,
            min_event_count: 1,
            restriction_type: r("AdsDynamicAudienceEventRestriction")
              .IN_THE_PAST,
            max_seconds: d,
            min_seconds: 0,
          });
    }
    function M(e, t, n) {
      return w(e, t, n).length > 0;
    }
    function w(e, t, n) {
      var r = [],
        o = T(t, n),
        a = function (n) {
          var t = e
            .filter(function (e) {
              return e.content_type === n;
            })
            .map(function (e) {
              return e.event_type;
            });
          D(n)
            .filter(function (e) {
              return !t.includes(e);
            })
            .forEach(function (e) {
              return r.push({ contentType: n, eventType: e });
            });
        };
      for (var i of o) a(i);
      return r;
    }
    function A(e, t) {
      var n = s._(/*BTDS*/ "", [
        s._enum(e, r("DynamicAdsContentTypesCapitalized$FbtEnum")),
        s._param("event source ids", t),
      ]);
      return n.toString();
    }
    function F(e, t, n, a, i) {
      var l = r("intlList")(
          a.map(function (e) {
            return r("AdsPixelConversionStandardEvents")[e.event_type].name;
          }),
        ),
        u = r("intlList")(
          i.map(function (e) {
            return r("AdsPixelConversionStandardEvents")[e.event_type].name;
          }),
        ),
        c = Math.round(e.min_seconds / o("DateConsts").SEC_PER_DAY),
        d = Math.round(e.max_seconds / o("DateConsts").SEC_PER_DAY),
        m;
      if (
        (!u && !e.enabled
          ? (m = s._(/*BTDS*/ "", [
              s._enum(t, r("DynamicAdsContentTypes$FbtEnum")),
              s._param("event source ids", n),
              s._param("list of inclusion events", l),
            ]))
          : u && !e.enabled
            ? (m = s._(/*BTDS*/ "", [
                s._enum(t, r("DynamicAdsContentTypes$FbtEnum")),
                s._param("event source ids", n),
                s._param("list of inclusion events", l),
                s._param("list of exclusion events", u),
              ]))
            : !u && e.enabled
              ? (m = s._(/*BTDS*/ "", [
                  s._enum(t, r("DynamicAdsContentTypes$FbtEnum")),
                  s._param("event source ids", n),
                  s._param("list of inclusion events", l),
                  s._param("start day", c),
                  s._param("end day", d),
                ]))
              : u &&
                e.enabled &&
                (m = s._(/*BTDS*/ "", [
                  s._enum(t, r("DynamicAdsContentTypes$FbtEnum")),
                  s._param("event source ids", n),
                  s._param("list of inclusion events", l),
                  s._param("list of exclusion events", u),
                  s._param("start day", c),
                  s._param("end day", d),
                ])),
        !m)
      )
        throw r("FBLogger")("dpa").mustfixThrow(
          "intl_string should never be empy at this point",
        );
      return m.toString();
    }
    function O(e) {
      return Math.min(u, Math.max(0, e));
    }
    function B(e) {
      if (
        !e.event_source_group_id &&
        (!e.event_sources || e.event_sources.isEmpty())
      )
        return !1;
      var t = function (t) {
        return !D(t.content_type).includes(t.event_type);
      };
      return !(
        e.inclusions.isEmpty() ||
        e.inclusions.some(t) ||
        e.exclusions.some(t)
      );
    }
    function W(e) {
      return e === r("CatalogVertical").FLIGHTS;
    }
    function q(e, t) {
      if (
        !r("adsDynamicCampaignHasUpsellDynamicAudience")(t) ||
        !e.preconfigured_options.upsell.enabled
      )
        return e;
      var n = e.preconfigured_options.upsell;
      return o("AdsReadonlyRecordUtils").updateReadonly(e, {
        exclusions: r("immutable").List(),
        inclusions: r("immutable").List([
          o("AdsDynamicAudienceDraftEvent").makeAdsDynamicAudienceDraftEvent({
            content_type: $(t),
            event_type: "Purchase",
            min_event_count: 1,
            restriction_type: r("AdsDynamicAudienceEventRestriction")
              .IN_THE_PAST,
            max_seconds: n.max_seconds,
            min_seconds: 0,
          }),
        ]),
      });
    }
    function U(e, t, n) {
      return !n &&
        t.count() === 0 &&
        e.count() === 1 &&
        e.first().event_type === "Purchase"
        ? o("AdsDynamicAudienceDraftUpsell").makeAdsDynamicAudienceDraftUpsell({
            enabled: !0,
            max_seconds: e.first().max_seconds,
          })
        : k();
    }
    function V(e) {
      if (!e) return !1;
      var t = JSON.parse(e),
        n = t.content_type,
        r = t.inclusions;
      return !(
        !r ||
        n !== "flight" ||
        (typeof r == "string" && (r = JSON.parse(r)), !Array.isArray(r)) ||
        !r.every(function (e) {
          return e.event === "Purchase";
        })
      );
    }
    function H(e, t, n) {
      return e.withMutations(function (e) {
        return t.forEach(function (t) {
          return e.update(t, n);
        });
      });
    }
    function G(e, t, n) {
      return t
        ? o("AdsReadonlyRecordUtils").updateReadonly(e, {
            inclusions: n(e.inclusions),
          })
        : o("AdsReadonlyRecordUtils").updateReadonly(e, {
            exclusions: n(e.exclusions),
          });
    }
    function z(e, t, n, r, o) {
      var a = r;
      return a == null
        ? H(e, t, function (e) {
            return e
              ? G(e, n, function (t) {
                  return t.map(function (t) {
                    return o(t, e);
                  });
                })
              : null;
          })
        : H(e, t, function (e) {
            return e
              ? G(e, n, function (t) {
                  return t.update(a, function (t) {
                    return o(t, e);
                  });
                })
              : null;
          });
    }
    function j(e, t) {
      return e === t
        ? !0
        : e == null || t == null
          ? !1
          : r("immutable").is(e.content_type, t.content_type) &&
            r("immutable").is(e.event_type, t.event_type) &&
            r("immutable").is(e.max_seconds, t.max_seconds) &&
            r("immutable").is(e.min_event_count, t.min_event_count) &&
            r("immutable").is(e.min_seconds, t.min_seconds) &&
            r("immutable").is(e.restriction_type, t.restriction_type);
    }
    function K(e, t) {
      return e === t
        ? !0
        : e == null || t == null
          ? !1
          : e.size === t.size &&
            e.every(function (e, n) {
              return j(e, t.get(n));
            });
    }
    function Q(e, t) {
      return e === t
        ? !0
        : e == null || t == null
          ? !1
          : r("immutable").is(e.enabled, t.enabled) &&
            r("immutable").is(e.max_seconds, t.max_seconds) &&
            r("immutable").is(e.min_seconds, t.min_seconds);
    }
    function X(e, t) {
      return e === t
        ? !0
        : e == null || t == null
          ? !1
          : Q(e.booking_window, t.booking_window) &&
            r("immutable").is(e.error, t.error) &&
            r("immutable").is(
              e.event_source_group_creation_in_progress,
              t.event_source_group_creation_in_progress,
            ) &&
            r("immutable").is(
              e.event_source_group_id,
              t.event_source_group_id,
            ) &&
            r("immutable").is(e.event_sources, t.event_sources) &&
            K(e.exclusions, t.exclusions) &&
            K(e.inclusions, t.inclusions) &&
            r("immutable").is(
              e.is_excluded_dynamic_audience,
              t.is_excluded_dynamic_audience,
            ) &&
            r("immutable").is(
              e.preconfigured_options,
              t.preconfigured_options,
            ) &&
            r("immutable").is(e.restrict_to_set_id, t.restrict_to_set_id) &&
            r("immutable").is(
              e.sliced_event_source_group_id,
              t.sliced_event_source_group_id,
            ) &&
            r("immutable").is(e.state, t.state);
    }
    function Y(e, t, n) {
      return t === e
        ? t
        : t.withMutations(function (n) {
            for (var a of e.keys())
              X(t.get(a), e.get(a)) ||
                n.update(a, function (e) {
                  return e
                    ? o("AdsReadonlyRecordUtils").updateReadonly(e, {
                        state: r("AdsDynamicAudienceDraftSaveState")
                          .UNPUBLISHED,
                      })
                    : null;
                });
          });
    }
    function J(t, n) {
      var a = n.eventSources,
        i = n.ids,
        l = n.setNameOnly;
      if (a != null) {
        if (l === !0)
          return H(t, i, function (t) {
            if (!t) return null;
            var n = t.event_sources;
            if (n == null)
              return o("AdsReadonlyRecordUtils").updateReadonly(t, {
                event_sources: a,
              });
            var i = [];
            return (
              n.forEach(function (t) {
                var n = t;
                ((e || (e = r("isEmpty")))(t.name) &&
                  (n = a.find(
                    function (e) {
                      return e.id === t.id;
                    },
                    null,
                    t,
                  )),
                  i.push(n));
              }),
              o("AdsReadonlyRecordUtils").updateReadonly(t, {
                event_sources: r("immutable").List(i),
              })
            );
          });
        var s = H(t, i, function (e) {
          return e
            ? o("AdsReadonlyRecordUtils").updateReadonly(e, {
                event_sources: a,
              })
            : null;
        });
        return Y(t, s, i);
      }
      return t;
    }
    function Z(e, t) {
      var n = t.eventSources,
        a = t.ids,
        i = t.setNameOnly;
      if (n != null && !i) {
        var l = H(e, a, function (e) {
          var t;
          if (!e || !n) return null;
          var a =
            (t = e.event_sources) == null
              ? void 0
              : t.filterNot(function (e) {
                  return e.source_type === r("ExternalEventSourceTypes").PAGE;
                });
          return a
            ? o("AdsReadonlyRecordUtils").updateReadonly(e, {
                event_sources: n.concat(a),
              })
            : o("AdsReadonlyRecordUtils").updateReadonly(e, {
                event_sources: n,
              });
        });
        return Y(e, l, a);
      }
      return e;
    }
    ((l.getDefaultRetentionDays = m),
      (l.getNewBookingWindow = p),
      (l.getNewDraftBase = _),
      (l.getBaseEvent = f),
      (l.getNewDraft = g),
      (l.isTravelVertical = h),
      (l.isAutoVertical = y),
      (l.getClaimObjectiveTypeForVertical = C),
      (l.getDefaultPreset = b),
      (l.getNewExclusionDraft = v),
      (l.getNewEmptyDraft = S),
      (l.getDefaultInclusions = R),
      (l.getRetargetingExclusions = L),
      (l.getDefaultExclusions = E),
      (l.getDefaultUpsell = k),
      (l.getContentType = I),
      (l.getContentTypes = T),
      (l.getEventTypes = D),
      (l.getNextEventType = x),
      (l.getDefaultContentTypeForVertical = $),
      (l.getVerticalForDynamicAdsContentType = P),
      (l.getNextEvent = N),
      (l.canAddEvent = M),
      (l.getUnusedEventTuples = w),
      (l.generateName = A),
      (l.generateDescription = F),
      (l.clipRetention = O),
      (l.isValidDraft = B),
      (l.requiresSetRestriction = W),
      (l.maybeTranformUpsellToPurchaseInclusion = q),
      (l.maybeTranformPurchaseInclusionToUpsell = U),
      (l.creationParamsEligibleForPurchaseUpsell = V),
      (l.mutateEach = H),
      (l.updateDraftEventList = G),
      (l.mutateEachInList = z),
      (l.unpublishIfChanged = Y),
      (l.setEventSourcesOnDynamicAudienceDraft = J),
      (l.updatePageEventSourcesOnDynamicAudienceDraft = Z));
  },
  226,
);
