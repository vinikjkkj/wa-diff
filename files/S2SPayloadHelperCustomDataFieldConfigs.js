__d(
  "S2SPayloadHelperCustomDataFieldConfigs",
  ["fbt", "S2SPayloadHelperServerEventConfigAssets"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c =
        ((e = {}),
        (e[
          (u = r("S2SPayloadHelperServerEventConfigAssets")).CUSTOM_PARAM_TITLE
        ] = {
          description: u.TYPE_STRING,
          example: "value",
          isOptional: !0,
          key: u.CUSTOM_PARAM_TITLE,
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.content_category = {
          description: u.TYPE_STRING,
          example: "Grocery",
          isOptional: !0,
          key: "content_category",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.content_ids = {
          description: u.TYPE_ARRAY_OF_STRING,
          example: "[ABC123]",
          isOptional: !0,
          key: "content_ids",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.content_name = {
          description: u.TYPE_STRING,
          example: "Lettuce",
          isOptional: !0,
          key: "content_name",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.content_type = {
          description: u.TYPE_STRING,
          example: "product",
          isOptional: !0,
          key: "content_type",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.contents = {
          description: u.TYPE_ARRAY_OF_OBJECT,
          example: "[{'id':123,'quantity':2,'item_price':5.99}]",
          isOptional: !0,
          key: "contents",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.delivery_category = {
          description: u.TYPE_STRING,
          example: "in_store",
          isOptional: !0,
          key: "delivery_category",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.num_items = {
          description: u.TYPE_STRING,
          example: "4",
          isOptional: !0,
          key: "num_items",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.order_id = {
          description: u.TYPE_STRING,
          example: "order1234",
          isOptional: !0,
          key: "order_id",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.predicted_ltv = {
          description: u.TYPE_FLOAT,
          example: "432.12",
          isOptional: !0,
          key: "predicted_ltv",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.value = {
          description: u.TYPE_FLOAT,
          example: "142.52",
          isOptional: !0,
          key: "value",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.search_string = {
          description: u.TYPE_STRING,
          example: "Shoes",
          isOptional: !0,
          key: "search_string",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        (e.status = {
          description: u.TYPE_STRING,
          example: "registered",
          isOptional: !0,
          key: "status",
          tooltipInfo: s._(/*BTDS*/ ""),
        }),
        e);
    l.SERVER_EVENT_CUSTOM_DATA_FIELD_CONFIG = c;
  },
  226,
);
