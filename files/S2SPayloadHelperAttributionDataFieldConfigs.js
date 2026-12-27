__d(
  "S2SPayloadHelperAttributionDataFieldConfigs",
  ["fbt", "S2SPayloadHelperServerEventConfigAssets"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d =
        ((e = {}),
        (e.attribution_share = {
          description: (c = r("S2SPayloadHelperServerEventConfigAssets"))
            .TYPE_FLOAT,
          example: "0.3",
          isOptional: !0,
          key: "attribution_share",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.attribution_value = {
          description: c.TYPE_FLOAT,
          example: "123.45",
          isOptional: !0,
          key: "attribution_value",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.attribution_model = {
          description: c.TYPE_STRING,
          example: "last_click",
          isOptional: !0,
          key: "attribution_model",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.ad_id = {
          description: c.TYPE_STRING,
          example: "125356789",
          isOptional: !0,
          key: "ad_id",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.adset_id = {
          description: c.TYPE_STRING,
          example: "125356789",
          isOptional: !0,
          key: "adset_id",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.campaign_id = {
          description: c.TYPE_STRING,
          example: "125356789",
          isOptional: !0,
          key: "campaign_id",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.attribution_source = {
          description: c.TYPE_STRING,
          example: "amm",
          isOptional: !0,
          key: "attribution_source",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.touchpoint_type = {
          description: c.TYPE_STRING,
          example: "onsite_click",
          isOptional: !0,
          key: "touchpoint_type",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.attribution_method = {
          description: c.TYPE_STRING,
          example: "deeplink",
          isOptional: !0,
          key: "attribution_method",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.decline_reason = {
          description: c.TYPE_STRING,
          example: "attribute_to_other_source",
          isOptional: !0,
          key: "decline_reason",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.auditing_token = {
          description: c.TYPE_STRING,
          example: "token",
          isOptional: !0,
          key: "auditing_token",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.linkage_key = {
          description: c.TYPE_STRING,
          example: "linkage_key",
          isOptional: !0,
          key: "linkage_key",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.attribution_setting = {
          description: c.TYPE_OBJECT,
          example:
            '{"inactivity_window_hours":24,"reattribution_window_hours":168}',
          isOptional: !0,
          key: "attribution_setting",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        e),
      m =
        ((u = {}),
        (u.inactivity_window_hours = {
          description: c.TYPE_INT,
          example: "24",
          isOptional: !0,
          key: "inactivity_window_hours",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (u.reattribution_window_hours = {
          description: c.TYPE_INT,
          example: "168",
          isOptional: !0,
          key: "reattribution_window_hours",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        u);
    ((l.SERVER_EVENT_ATTRIBUTION_DATA_FIELD_CONFIG = d),
      (l.ATTRIBUTION_SETTING_SUB_FIELDS_CONFIGS = m));
  },
  226,
);
