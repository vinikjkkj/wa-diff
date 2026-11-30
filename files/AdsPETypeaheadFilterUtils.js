__d(
  "AdsPETypeaheadFilterUtils",
  [
    "fbt",
    "$InternalEnum",
    "AdObjectLevelLabelsStatic",
    "AdsMgmt2026H1ExperimentUtils",
    "AdsPETypeaheadFilterInputUtils",
    "AdsPETypeaheadFilterPlaceholderUtils",
    "AdsPETypeaheadSearchableEntryTypes",
    "GeoHeading.react",
    "flattenArray",
    "groupArrayAsMap",
    "intlList",
    "isEmpty",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = [
        o("AdsPETypeaheadSearchableEntryTypes").RECENTLY_USED,
        o("AdsPETypeaheadSearchableEntryTypes").ID,
        o("AdsPETypeaheadSearchableEntryTypes").RB_ID,
        o("AdsPETypeaheadSearchableEntryTypes").NAME,
        o("AdsPETypeaheadSearchableEntryTypes").RB_CB_NAME,
        o("AdsPETypeaheadSearchableEntryTypes").RB_NAME,
        o("AdsPETypeaheadSearchableEntryTypes").DELIVERY_STATUS,
        o("AdsPETypeaheadSearchableEntryTypes").DELIVERY_STATUS_V2,
        o("AdsPETypeaheadSearchableEntryTypes").ONE_CLICK_FILTERS,
        o("AdsPETypeaheadSearchableEntryTypes").MAIBA_FILTER,
        o("AdsPETypeaheadSearchableEntryTypes").ACTION_CATEGORIES,
        o("AdsPETypeaheadSearchableEntryTypes").AUTOSUGGESTED_NAME,
        o("AdsPETypeaheadSearchableEntryTypes").AUTOSUGGESTED_LABELS,
        o("AdsPETypeaheadSearchableEntryTypes").NAME_KEYWORD,
        o("AdsPETypeaheadSearchableEntryTypes").RB_DELIVERY_STATUS,
        o("AdsPETypeaheadSearchableEntryTypes").SUGGESTED_FIELD,
        o("AdsPETypeaheadSearchableEntryTypes").FIELD,
        o("AdsPETypeaheadSearchableEntryTypes").SAVED,
      ],
      m = [
        o("AdsPETypeaheadSearchableEntryTypes").MAIBA_FILTER,
        o("AdsPETypeaheadSearchableEntryTypes").RECENTLY_USED,
        o("AdsPETypeaheadSearchableEntryTypes").ID,
        o("AdsPETypeaheadSearchableEntryTypes").RB_ID,
        o("AdsPETypeaheadSearchableEntryTypes").NAME,
        o("AdsPETypeaheadSearchableEntryTypes").RB_CB_NAME,
        o("AdsPETypeaheadSearchableEntryTypes").RB_NAME,
        o("AdsPETypeaheadSearchableEntryTypes").DELIVERY_STATUS,
        o("AdsPETypeaheadSearchableEntryTypes").DELIVERY_STATUS_V2,
        o("AdsPETypeaheadSearchableEntryTypes").ONE_CLICK_FILTERS,
        o("AdsPETypeaheadSearchableEntryTypes").ACTION_CATEGORIES,
        o("AdsPETypeaheadSearchableEntryTypes").AUTOSUGGESTED_NAME,
        o("AdsPETypeaheadSearchableEntryTypes").AUTOSUGGESTED_LABELS,
        o("AdsPETypeaheadSearchableEntryTypes").NAME_KEYWORD,
        o("AdsPETypeaheadSearchableEntryTypes").RB_DELIVERY_STATUS,
        o("AdsPETypeaheadSearchableEntryTypes").SUGGESTED_FIELD,
        o("AdsPETypeaheadSearchableEntryTypes").FIELD,
        o("AdsPETypeaheadSearchableEntryTypes").SAVED,
      ];
    function p(e) {
      return e != null && e.isMAIBAPromoted ? m : d;
    }
    var _ = /[\d]+/g,
      f = n("$InternalEnum").Mirrored([
        "DYNAMIC_NAME",
        "SELECTION",
        "ACTIVE",
        "COST_PER_RESULT",
        "AUDIENCE",
        "CHANGED",
        "REACH",
        "PENDING",
        "HAD_DELIVERY",
        "OBJECTIVES",
        "IMPRESSIONS",
        "FREQUENCY",
        "LIFETIME_SPENT",
        "ATTRIBUTION_SETTING",
        "CPA_OR_CPM",
      ]),
      g = [].concat(
        Array(5).fill(f.ACTIVE),
        Array(3).fill(f.PENDING),
        Array(2).fill(f.HAD_DELIVERY),
        Array(2).fill(f.OBJECTIVES),
        Array(3).fill(f.DYNAMIC_NAME),
      );
    for (var h of f.members()) g.includes(h) || g.push(h);
    function y(e) {
      var t;
      return (t = e.match(_)) != null ? t : [];
    }
    function C(e) {
      return (
        e != null &&
        (o("AdsPETypeaheadFilterInputUtils").isSearchByIDField(e) ||
          [
            "SEARCH_BY_ADGROUP_IDS",
            "SEARCH_BY_CAMPAIGN_IDS",
            "SEARCH_BY_CAMPAIGN_GROUP_IDS",
            "SEARCH_BY_ADGROUP_IDS-STRING_SET",
            "SEARCH_BY_ADGROUP_ID-STRING",
            "SEARCH_BY_CAMPAIGN_GROUP_ID-STRING",
            "SEARCH_BY_CAMPAIGN_ID-STRING",
            "SEARCH_BY_FUNDING_PAGE_IDS",
            "SEARCH_BY_PRODUCT_CATALOG_IDS",
          ].includes(e.name))
      );
    }
    function b(e) {
      return C(e);
    }
    function v(t, n) {
      var o = r("groupArrayAsMap")(t, function (e) {
          return e.getEntryType();
        }),
        a = p(n);
      return new Map(
        a
          .filter(function (t) {
            return !(e || (e = r("isEmpty")))(o.get(t));
          })
          .map(function (e) {
            var t;
            return [e, (t = o.get(e)) != null ? t : []];
          }),
      );
    }
    function S(e, t) {
      return r("flattenArray")(Array.from(v(e, t).values()));
    }
    function R(e, t, n) {
      return e === o("AdsPETypeaheadSearchableEntryTypes").RECENTLY_USED
        ? s._(/*BTDS*/ "")
        : e === o("AdsPETypeaheadSearchableEntryTypes").SAVED
          ? s._(/*BTDS*/ "")
          : e === o("AdsPETypeaheadSearchableEntryTypes").FIELD
            ? s._(/*BTDS*/ "")
            : e ===
                  o("AdsPETypeaheadSearchableEntryTypes").AUTOSUGGESTED_NAME ||
                e === o("AdsPETypeaheadSearchableEntryTypes").NAME_KEYWORD
              ? o(
                  "AdsMgmt2026H1ExperimentUtils",
                ).getIsAccountInFullNameTypeahead()
                ? E(t)
                : s._(/*BTDS*/ "")
              : e ===
                  o("AdsPETypeaheadSearchableEntryTypes").AUTOSUGGESTED_LABELS
                ? s._(/*BTDS*/ "")
                : e === o("AdsPETypeaheadSearchableEntryTypes").NAME ||
                    e === o("AdsPETypeaheadSearchableEntryTypes").RB_CB_NAME ||
                    e === o("AdsPETypeaheadSearchableEntryTypes").RB_NAME ||
                    e ===
                      o("AdsPETypeaheadSearchableEntryTypes").SUGGESTED_FIELD
                  ? n != null && n.isMAIBAPromoted
                    ? null
                    : s._(/*BTDS*/ "")
                  : e ===
                        o("AdsPETypeaheadSearchableEntryTypes").MAIBA_FILTER &&
                      n != null &&
                      n.isMAIBAPromoted
                    ? s._(/*BTDS*/ "")
                    : null;
    }
    function L(e, t) {
      return e === o("AdsPETypeaheadSearchableEntryTypes").NAME
        ? s._(/*BTDS*/ "")
        : e === o("AdsPETypeaheadSearchableEntryTypes").MAIBA_FILTER
          ? s._(/*BTDS*/ "")
          : R(e, t);
    }
    function E(e) {
      return e === "ad_set"
        ? s._(/*BTDS*/ "")
        : e === "ad"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function k(e, t) {
      return e === !0
        ? t === !0
          ? o("AdsPETypeaheadFilterPlaceholderUtils")
              .TYPEAHEAD_PLACEHOLDERS_WITH_MAIBA
          : o("AdsPETypeaheadFilterPlaceholderUtils")
              .TYPEAHEAD_PLACEHOLDERS_DEFAULT
        : s._(/*BTDS*/ "");
    }
    k.displayName = k.name + " [from " + i.id + "]";
    function I(e, t, n) {
      if (t == null)
        return s._(/*BTDS*/ "", [s._param("ad object selector item label", n)]);
      var o =
        e === "campaign"
          ? r("AdObjectLevelLabelsStatic").CAMPAIGN_GROUP.toString()
          : e === "ad_set"
            ? r("AdObjectLevelLabelsStatic").CAMPAIGN.toString()
            : e === "ad"
              ? r("AdObjectLevelLabelsStatic").ADGROUP.toString()
              : "";
      return s._(/*BTDS*/ "", [
        s._param("ad object selector item label", o + " " + t.toString()),
      ]);
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T(e) {
      return e === "SEARCH_BY_CAMPAIGN_GROUP_ID"
        ? "SEARCH_BY_CAMPAIGN_GROUP_IDS"
        : e === "SEARCH_BY_CAMPAIGN_ID"
          ? "SEARCH_BY_CAMPAIGN_IDS"
          : e === "SEARCH_BY_ADGROUP_ID"
            ? "SEARCH_BY_ADGROUP_IDS"
            : e === "FUNDING_PAGE_ID"
              ? "SEARCH_BY_FUNDING_PAGE_IDS"
              : e === "PRODUCT_CATALOG_ID"
                ? "SEARCH_BY_PRODUCT_CATALOG_IDS"
                : e;
    }
    function D(e) {
      return e === "SEARCH_BY_CAMPAIGN_GROUP_IDS"
        ? "SEARCH_BY_CAMPAIGN_GROUP_ID"
        : e === "SEARCH_BY_CAMPAIGN_IDS"
          ? "SEARCH_BY_CAMPAIGN_ID"
          : e === "SEARCH_BY_ADGROUP_IDS"
            ? "SEARCH_BY_ADGROUP_ID"
            : e === "SEARCH_BY_FUNDING_PAGE_IDS"
              ? "FUNDING_PAGE_ID"
              : e === "SEARCH_BY_PRODUCT_CATALOG_IDS"
                ? "PRODUCT_CATALOG_ID"
                : e;
    }
    var x = 5,
      $ = /^[0-9]\d*$/;
    function P(e) {
      return (
        e != null &&
        e.trim() !== "" &&
        e.length >= o("AdsPETypeaheadFilterInputUtils").MIN_ID_LENGTH &&
        $.test(e) &&
        e.length < 30
      );
    }
    function N(e) {
      return (
        e === "ADGROUP_DELIVERY_STATUS" ||
        e === "CAMPAIGN_DELIVERY_STATUS" ||
        e === "CAMPAIGN_GROUP_DELIVERY_STATUS"
      );
    }
    function M(e) {
      return (
        e === "ADGROUP_CHANGED" ||
        e === "CAMPAIGN_CHANGED" ||
        e === "CAMPAIGN_GROUP_CHANGED"
      );
    }
    function w(e) {
      return (
        e === "ad.lifetime_spent" ||
        e === "adset.lifetime_spent" ||
        e === "campaign.lifetime_spent"
      );
    }
    function A(e) {
      return e === "ad.cpa" || e === "adset.cpa" || e === "campaign.cpa";
    }
    function F(e) {
      return (
        e === "ad.action_values:onsite_conversion.purchase" ||
        e === "adset.action_values:onsite_conversion.purchase" ||
        e === "campaign.action_values:onsite_conversion.purchase"
      );
    }
    var O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ ""),
      z = 3;
    function j(e, t, n) {
      var o = t
        .map(function (e) {
          return e.trim();
        })
        .filter(Boolean);
      return o.length === 1 || o.length === 2 || o.length === 3
        ? (function () {
            var t = r("intlList")(o, e, r("intlList").DELIMITERS.COMMA);
            return c.jsx(r("GeoHeading.react"), {
              display: "truncate",
              level: 4,
              children: t,
            });
          })()
        : (function () {
            var t = s._(/*BTDS*/ "", [s._plural(o.length - n, "number")]);
            return c.jsx(r("GeoHeading.react"), {
              display: "truncate",
              level: 4,
              children: r("intlList")(
                [].concat(o.slice(0, n), [t]),
                e,
                r("intlList").DELIMITERS.COMMA,
              ),
            });
          })();
    }
    ((j.displayName = j.name + " [from " + i.id + "]"),
      (l.parseIDs = y),
      (l.shouldUseUpdatedIDFilterModal = b),
      (l.groupEntries = v),
      (l.sortEntries = S),
      (l.getSectionTitle = R),
      (l.getAISearchV2SectionTitle = L),
      (l.getSearchBarPlaceholderText = k),
      (l.getAdObjectLevelSelectorItemLabel = I),
      (l.getSearchByIDsFilterFieldName = T),
      (l.getIDFilterNameFromSearchByIDsFilterFieldName = D),
      (l.ID_FILTER_MODAL_MAX_ROWS = x),
      (l.isValidFBIDNumberString = P),
      (l.isFilterDeliveryStatus = N),
      (l.isFilterRecentlyChanged = M),
      (l.isFilterLifetimeSpent = w),
      (l.isFilterCPA = A),
      (l.isFilterMetaPurchaseConversionValue = F),
      (l.DELIVERY_FILTER_LABEL = O),
      (l.DELIVERY_FILTER_LABEL_LOWER_CASE = B),
      (l.NAME_FILTER_LABEL = W),
      (l.NAME_FILTER_LABEL_LOWER_CASE = q),
      (l.RECENTLY_CHANGED_FILTER_LABEL = U),
      (l.LIFETIME_SPENT_LABEL = V),
      (l.CPA_FILTER_LABEL = H),
      (l.META_PURCHASE_CONVERSION_VALUE_FILTER_LABEL = G),
      (l.FILTER_TOKEN_TRUNCATION_THRESHOLD = z),
      (l.getFormattedNameFilterTokens = j));
  },
  226,
);
