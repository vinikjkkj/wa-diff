__d(
  "ClientPromotedObject-resolvers",
  ["ClientPromotedObject-application_id-resolver"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = importNamespace(
      "ClientPromotedObject-application_id-resolver",
    ).application_id;
    function l(e) {
      return e.custom_conversion_id;
    }
    function s(e) {
      return e.custom_event_type;
    }
    function u(e) {
      return e.event_id;
    }
    function c(e) {
      return e.is_catalog_user_acknowledged;
    }
    function d(e) {
      return e.object_store_url;
    }
    function m(e) {
      return e.offer_id;
    }
    function p(e) {
      return e.offline_conversion_data_set_id;
    }
    function _(e) {
      return e.offsite_conversion_event_id;
    }
    function f(e) {
      return e.page_id != null ? { id: e.page_id } : null;
    }
    function g(e) {
      return e.page_id;
    }
    function h(e) {
      return e.pixel_aggregation_rule;
    }
    function y(e) {
      return e.pixel_id;
    }
    function C(e) {
      return e.pixel_rule;
    }
    function b(e) {
      return e.place_page_set_id;
    }
    function v(e) {
      return e.product_catalog_id != null
        ? { id: String(e.product_catalog_id) }
        : null;
    }
    function S(e) {
      return e.product_catalog_id;
    }
    function R(e) {
      return e.product_set_id;
    }
    function L(e) {
      return e.retention_days;
    }
    function E(e) {
      return e.live_video_destination;
    }
    function k(e) {
      return e.product_catalog_id != null
        ? { id: String(e.product_catalog_id) }
        : null;
    }
    ((i.application_id = e),
      (i.custom_conversion_id = l),
      (i.custom_event_type = s),
      (i.event_id = u),
      (i.is_catalog_user_acknowledged = c),
      (i.object_store_url = d),
      (i.offer_id = m),
      (i.offline_conversion_data_set_id = p),
      (i.offsite_conversion_event_id = _),
      (i.page = f),
      (i.page_id = g),
      (i.pixel_aggregation_rule = h),
      (i.pixel_id = y),
      (i.pixel_rule = C),
      (i.place_page_set_id = b),
      (i.product_catalog = v),
      (i.product_catalog_id = S),
      (i.product_set_id = R),
      (i.retention_days = L),
      (i.live_video_destination = E),
      (i.manager_catalog = k));
  },
  66,
);
