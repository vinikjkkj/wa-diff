__d(
  "AdsTargetingAudienceLabelsTaxonomy",
  ["fbt", "$InternalEnum", "gkx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "LEADS",
        "CUSTOMER_TYPES",
        "ENGAGED_AUDIENCES",
        "CUSTOMERS",
        "BUSINESS_CONTROLS",
        "OTHER_AUDIENCES",
      ]),
      u = s._(/*BTDS*/ ""),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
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
      N = s._(/*BTDS*/ ""),
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = s._(/*BTDS*/ ""),
      F = s._(/*BTDS*/ ""),
      O = s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ ""),
      V = s._(/*BTDS*/ ""),
      H = s._(/*BTDS*/ ""),
      G = s._(/*BTDS*/ "");
    function z() {
      return r("gkx")("19004");
    }
    var j = [e.ENGAGED_AUDIENCES, e.CUSTOMERS, e.OTHER_AUDIENCES];
    function K(t) {
      switch (t) {
        case e.ENGAGED_AUDIENCES:
          return { name: u, description: c };
        case e.CUSTOMERS:
          return { name: T, description: p };
        case e.OTHER_AUDIENCES:
        case e.LEADS:
        case e.CUSTOMER_TYPES:
        case e.BUSINESS_CONTROLS:
          return { name: d, description: m };
      }
    }
    function Q(t) {
      switch (t) {
        case e.ENGAGED_AUDIENCES:
          return [
            { value: "qualified_leads", name: L, description: E },
            { value: "disqualified_leads", name: k, description: I },
            { value: "app_users", name: z() ? $ : P, description: N },
            { value: "trial_users", name: M, description: w },
            { value: "cart_abandoners", name: A, description: F },
            { value: "engaged_users", name: O, description: B },
          ];
        case e.CUSTOMERS:
          return [
            { value: "high_value_customers", name: _, description: f },
            { value: "low_value_customers", name: g, description: h },
            { value: "recent_purchasers", name: y, description: C },
            { value: "at_risk", name: b, description: v },
            { value: "disengaged", name: S, description: R },
            { value: "general_customers", name: x, description: D },
          ];
        case e.OTHER_AUDIENCES:
        case e.LEADS:
        case e.CUSTOMER_TYPES:
        case e.BUSINESS_CONTROLS:
          return [
            { value: "personas", name: W, description: q },
            { value: "other_1", name: U, description: G },
            { value: "other_2", name: V, description: G },
            { value: "other_3", name: H, description: G },
          ];
      }
    }
    var X = new Set(["restricted_users", "personas"]),
      Y = new Set(["cart_abandoners", "recent_purchasers"]);
    ((l.AudienceLabelGroup = e),
      (l.AUDIENCE_LABEL_HIGH_VALUE_CUSTOMERS_NAME = _),
      (l.AUDIENCE_LABEL_LOW_VALUE_CUSTOMERS_NAME = g),
      (l.AUDIENCE_LABEL_QUALIFIED_LEADS_NAME = L),
      (l.AUDIENCE_LABEL_DISQUALIFIED_LEADS_NAME = k),
      (l.AUDIENCE_LABEL_CUSTOMER_LEADS_NAME = T),
      (l.AUDIENCE_LABEL_GENERAL_CUSTOMERS_NAME = x),
      (l.AUDIENCE_LABEL_V2_TAXONOMY_GROUPS = j),
      (l.getAudienceSelectorV2GroupInfo = K),
      (l.getAudienceSelectorV2GroupItems = Q),
      (l.DEPRECATED_AUDIENCE_LABELS = X),
      (l.VAR_BETA_ONLY_AUDIENCE_LABELS = Y));
  },
  226,
);
