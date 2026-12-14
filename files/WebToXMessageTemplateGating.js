__d(
  "WebToXMessageTemplateGating",
  ["gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return r("gkx")("7672")
        ? !0
        : e
          ? r("qex")._("3482") === !0
          : r("qex")._("3520") === !0;
    }
    function s(e) {
      return e ? r("gkx")("9211") === !0 : r("gkx")("9286") === !0;
    }
    function u(e) {
      return e ? r("qex")._("4765") === !0 : r("qex")._("4766") === !0;
    }
    ((l.enablePTWAMessageTemplateQE = e),
      (l.enableWTXNonSalesMessageTemplate = s),
      (l.shouldEnableWebToWhatsAppFirstMessageTemplate = u));
  },
  98,
);
