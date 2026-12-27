__d(
  "S2SPayloadHelperServerFieldConfig",
  ["fbt", "S2SPayloadHelperServerEventConfigAssets"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c =
        ((e = {}),
        (e.event_id = {
          description: (u = r("S2SPayloadHelperServerEventConfigAssets"))
            .TYPE_STRING,
          example: "event.id.123",
          isOptional: !0,
          key: "event_id",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.event_source_url = {
          description: u.TYPE_STRING,
          example: "http://jaspers-market.com/product/123",
          isOptional: !1,
          key: "event_source_url",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.opt_out = {
          description: u.TYPE_BOOLEAN,
          example: "True",
          isOptional: !0,
          key: "opt_out",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.data_processing_options = {
          description: u.TYPE_ARRAY_OF_STRING,
          example: "['LDU']",
          isOptional: !0,
          key: "data_processing_options",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.data_processing_options_country = {
          description: u.TYPE_INT,
          example: "0",
          isOptional: !0,
          key: "data_processing_options_country",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.data_processing_options_state = {
          description: u.TYPE_INT,
          example: "0",
          isOptional: !0,
          key: "data_processing_options_state",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        e);
    l.SERVER_EVENT_FIELDS_CONFIG = c;
  },
  226,
);
