__d(
  "WAWebHatchDenyOnlyWire",
  ["WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["allow_session", "allow_today", "allow_always"]);
    function s(e, t) {
      var n,
        r = (n = o("WAWebHatchJsonReaders")).readField(e, "payload"),
        a = n.readStringOrEmpty(r, "type");
      return babelHelpers.extends(
        {},
        u(m(e, r, a, t)),
        c(n.readField(n.readObject(r, a + "_payload"), "lodging") != null),
        d(r, a),
      );
    }
    function u(e) {
      return e ? { isConnectorOrder: !0 } : {};
    }
    function c(e) {
      return e ? { isLodgingSent: !0 } : {};
    }
    function d(e, t) {
      var n =
        t === "delivery_checkout"
          ? o("WAWebHatchJsonReaders").readTrimmedString(
              o("WAWebHatchJsonReaders").readObject(
                o("WAWebHatchJsonReaders").readObject(
                  e,
                  "delivery_checkout_payload",
                ),
                "provider",
              ),
              "id",
            )
          : "";
      return n !== "" ? { deliveryProviderId: n } : {};
    }
    function m(t, n, r, a) {
      return (
        r === "connector" &&
        (o("WAWebHatchJsonReaders").readField(
          n,
          "connector_checkout_payload",
        ) != null ||
          (o("WAWebHatchJsonReaders").readField(
            o("WAWebHatchJsonReaders").readField(t, "display"),
            "request_preview_document",
          ) != null &&
            o("WAWebHatchJsonReaders").readField(
              o("WAWebHatchJsonReaders").readObject(n, "connector_payload"),
              "turn_grant_eligible",
            ) !== !0 &&
            a.includes("allow_once") &&
            !a.some(function (t) {
              return e.has(t);
            })))
      );
    }
    l.readHatchDenyOnlyWire = s;
  },
  98,
);
