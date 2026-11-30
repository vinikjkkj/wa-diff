__d(
  "AdsTargetingAudienceLabelsConstants",
  [
    "fbt",
    "ix",
    "AdsCustomAudienceLabelAPI",
    "AdsLearnMore.react",
    "AdsTargetingAudienceLabelsHelpCentreConstants",
    "AdsTargetingAudienceLabelsTaxonomy",
    "AudienceLabelsGKUtils",
    "fbicon",
    "meta-brand-shopping-bag-filled-16",
    "meta-brand-speech-bubble-stacked-filled-16",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ "");
    function C() {
      return s._(/*BTDS*/ "", [
        s._param(
          "link",
          c.jsx(r("AdsLearnMore.react"), {
            cmsID: o("AdsTargetingAudienceLabelsHelpCentreConstants")
              .AUDIENCE_LABEL_CMS_ID,
            forceNewWindow: !0,
            label: o("AdsTargetingAudienceLabelsHelpCentreConstants")
              .ABOUT_AUDIENCE_LABELS,
          }),
        ),
      ]);
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b() {
      return s._(/*BTDS*/ "", [
        s._param(
          "link",
          c.jsx(r("AdsLearnMore.react"), {
            cmsID: o("AdsTargetingAudienceLabelsHelpCentreConstants")
              .AUDIENCE_LABEL_CMS_ID,
            forceNewWindow: !0,
            label: o("AdsTargetingAudienceLabelsHelpCentreConstants")
              .ABOUT_AUDIENCE_LABELS,
          }),
        ),
      ]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    var v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = s._(/*BTDS*/ ""),
      $ = s._(/*BTDS*/ ""),
      P = s._(/*BTDS*/ ""),
      N = [
        o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup.LEADS,
        o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .CUSTOMER_TYPES,
        o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .ENGAGED_AUDIENCES,
        o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup.CUSTOMERS,
        o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .BUSINESS_CONTROLS,
        o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .OTHER_AUDIENCES,
      ];
    function M(e) {
      switch (e) {
        case o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .ENGAGED_AUDIENCES:
          return o("meta-brand-speech-bubble-stacked-filled-16")
            .metaBrandSpeechBubbleStackedNucleusMessagesFilled16;
        case o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .CUSTOMERS:
          return o("meta-brand-shopping-bag-filled-16")
            .metaBrandShoppingBagShoppingBagFlaredFilled16;
        default:
          return o("fbicon")._(u("624928"), 16);
      }
    }
    function w(e) {
      switch (e) {
        case o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .BUSINESS_CONTROLS:
          return {
            name: R,
            description: L,
            icon: o("fbicon")._(u("714935"), 16),
            items: [{ value: "restricted_users", name: x, description: $ }],
          };
        case o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup.LEADS:
          return {
            name: v,
            description: P,
            items: [
              {
                value: "qualified_leads",
                name: o("AdsTargetingAudienceLabelsTaxonomy")
                  .AUDIENCE_LABEL_QUALIFIED_LEADS_NAME,
                description: I,
              },
              {
                value: "disqualified_leads",
                name: o("AdsTargetingAudienceLabelsTaxonomy")
                  .AUDIENCE_LABEL_DISQUALIFIED_LEADS_NAME,
                description: T,
              },
              {
                value: "general_customers",
                name: o("AdsTargetingAudienceLabelsTaxonomy")
                  .AUDIENCE_LABEL_GENERAL_CUSTOMERS_NAME,
                description: D,
              },
            ],
          };
        case o("AdsTargetingAudienceLabelsTaxonomy").AudienceLabelGroup
          .CUSTOMER_TYPES:
          return {
            name: o("AdsTargetingAudienceLabelsTaxonomy")
              .AUDIENCE_LABEL_CUSTOMER_LEADS_NAME,
            description: P,
            items: [
              {
                value: "high_value_customers",
                name: o("AdsTargetingAudienceLabelsTaxonomy")
                  .AUDIENCE_LABEL_HIGH_VALUE_CUSTOMERS_NAME,
                description: E,
              },
              {
                value: "low_value_customers",
                name: o("AdsTargetingAudienceLabelsTaxonomy")
                  .AUDIENCE_LABEL_LOW_VALUE_CUSTOMERS_NAME,
                description: k,
              },
            ],
          };
        default: {
          var t = o(
            "AdsTargetingAudienceLabelsTaxonomy",
          ).getAudienceSelectorV2GroupInfo(e);
          return {
            name: t.name,
            description: t.description,
            icon: M(e),
            items: o(
              "AdsTargetingAudienceLabelsTaxonomy",
            ).getAudienceSelectorV2GroupItems(e),
          };
        }
      }
    }
    function A(e) {
      var t = w(e);
      return t.items;
    }
    function F(e) {
      var t = o("AudienceLabelsGKUtils").isAudienceLabelsVARBetaGKEnabled();
      return A(e).filter(function (e) {
        return o(
          "AdsTargetingAudienceLabelsTaxonomy",
        ).DEPRECATED_AUDIENCE_LABELS.has(e.value)
          ? !1
          : o(
                "AdsTargetingAudienceLabelsTaxonomy",
              ).VAR_BETA_ONLY_AUDIENCE_LABELS.has(e.value)
            ? t
            : !0;
      });
    }
    var O = new Map();
    function B(e) {
      var t = O.get(e);
      if (t != null) return t;
      var n = new Set(
        A(e).map(function (e) {
          return e.value;
        }),
      );
      return (O.set(e, n), n);
    }
    function W() {
      return Object.fromEntries(
        N.flatMap(function (e) {
          return A(e).map(function (e) {
            return [e.value, e.name];
          });
        }),
      );
    }
    function q(e) {
      var t = r("AdsCustomAudienceLabelAPI").cast(e);
      return t != null ? W()[t] : null;
    }
    ((l.AUDIENCE_LABEL_V2_TAXONOMY_GROUPS = o(
      "AdsTargetingAudienceLabelsTaxonomy",
    ).AUDIENCE_LABEL_V2_TAXONOMY_GROUPS),
      (l.DEPRECATED_AUDIENCE_LABELS = o(
        "AdsTargetingAudienceLabelsTaxonomy",
      ).DEPRECATED_AUDIENCE_LABELS),
      (l.VAR_BETA_ONLY_AUDIENCE_LABELS = o(
        "AdsTargetingAudienceLabelsTaxonomy",
      ).VAR_BETA_ONLY_AUDIENCE_LABELS),
      (l.AudienceLabelGroup = o(
        "AdsTargetingAudienceLabelsTaxonomy",
      ).AudienceLabelGroup),
      (l.AUDIENCE_LABEL_SELECTOR_LABEL = d),
      (l.AUDIENCE_LABEL_CLEAR_BUTTON_LABEL = m),
      (l.AUDIENCE_LABEL_FOR_NO_LABEL_IN_AUDIENCE_TABLE = p),
      (l.AUDIENCE_LABEL_FOR_NO_LABEL_IN_AUDIENCE_TABLE_PANE = _),
      (l.AUDIENCE_LABEL_FOR_NO_LABEL_IN_AUDIENCE_TABLE_PANE_ADD_LABEL = f),
      (l.AUDIENCE_LABEL_GHOST_TEXT = g),
      (l.AUDIENCE_LABEL_GHOST_TOOLTIP_HEADER = h),
      (l.AUDIENCE_LABEL_GHOST_TOOLTIP_BODY = y),
      (l.getAudienceLabelSelectorDescription = C),
      (l.getAudienceLabelSelectorDescriptionV2 = b),
      (l.AUDIENCE_LABEL_GROUP_LEADS_NAME = v),
      (l.AUDIENCE_LABEL_GROUP_CUSTOMER_TYPES_NAME = S),
      (l.getAudienceSelectorGroupConfig = w),
      (l.getAudienceSelectorGroupItems = A),
      (l.getSelectableAudienceLabelItemsForGroup = F),
      (l.getAudienceLabelValueSetForGroup = B),
      (l.getAudienceLabelNames = W),
      (l.getAudienceLabelNameForValue = q));
  },
  226,
);
