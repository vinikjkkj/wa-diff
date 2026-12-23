__d(
  "WAWebHatchConnectorFileDecoder",
  [
    "WALogger",
    "WAWebHatchConnectInfoDecoder",
    "WAWebHatchJsonReaders",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "{date}",
      c = "generating",
      d = /^(\d{4})-(\d{2})-(\d{2})$/,
      m = "meta_interests";
    function p(e) {
      var t;
      return (
        e.state === "connected" &&
        e.managementKind !== "policy_only" &&
        ((t = e.hasFile) != null ? t : e.id === m)
      );
    }
    function _(e, t, n) {
      var r = o("WAWebHatchJsonReaders").readObject(e, "file"),
        a = o("WAWebHatchJsonReaders").readObject(r, "copy"),
        i = C(r),
        l = function (t) {
          return t == null ? null : b(t, i, n);
        },
        s = y(a, "disconnect_confirmation");
      return {
        file: {
          deleteConfirmation: h(a),
          disconnectConfirmation: s,
          disconnectLabel: s == null ? null : L(a, "disconnect_label"),
          isGenerating: L(r, "status") === c,
          note: l(L(a, "file_note")),
          section: f(r, a, t, l),
        },
        isConnected:
          o("WAWebHatchJsonReaders").readTrimmedString(e, "state") ===
          "connected",
      };
    }
    function f(e, t, n, r) {
      var a,
        i = L(t, "file_title"),
        l = r(L(t, "footer")),
        s =
          (a = L(e, "path")) != null
            ? a
            : o("WAWebHatchJsonReaders").trimToNull(n != null ? n : "");
      if (i == null || l == null || s == null) return null;
      var u = L(e, "status") === c ? L(t, "generating_subtitle") : null;
      return {
        file: {
          path: s,
          subtitle: u != null ? u : L(t, "file_subtitle"),
          title: i,
        },
        footer: l,
        learnMore: g(t),
        title: L(t, "section_title"),
      };
    }
    function g(e) {
      var t = L(e, "learn_more_label"),
        n = L(e, "learn_more_url");
      return t != null &&
        n != null &&
        o("WAWebHatchConnectInfoDecoder").isUsableHttpsUrl(n)
        ? { label: t, url: n }
        : null;
    }
    function h(e) {
      var t = y(e, "delete_confirmation");
      return (t == null ? void 0 : t.cancelLabel) == null ? null : t;
    }
    function y(e, t) {
      var n = o("WAWebHatchJsonReaders").readObject(e, t),
        r = L(n, "title"),
        a = L(n, "body"),
        i = L(n, "confirm_label");
      return r == null || a == null || i == null
        ? null
        : {
            body: a,
            cancelLabel: L(n, "cancel_label"),
            confirmLabel: i,
            title: r,
          };
    }
    function C(t) {
      var n = L(t, "starts_on");
      if (n == null) return null;
      var r = v(n);
      return (
        r == null &&
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-connectors: file starts_on is not a calendar day",
              ])),
          ),
        r
      );
    }
    function b(e, t, n) {
      return e.includes(u) ? (t == null ? null : e.split(u).join(S(t, n))) : e;
    }
    function v(e) {
      var t = d.exec(e);
      if (t == null) return null;
      var n = Number(t[1]),
        r = Number(t[2]) - 1,
        o = Number(t[3]),
        a = new Date(Date.UTC(n, r, o));
      return a.getUTCFullYear() === n &&
        a.getUTCMonth() === r &&
        a.getUTCDate() === o
        ? a
        : null;
    }
    function S(e, t) {
      try {
        return R(t != null ? t : []).format(e);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connectors: file date locale is not usable",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-connectors-file-date-locale"),
          R([]).format(e)
        );
      }
    }
    function R(e) {
      return new Intl.DateTimeFormat(e, {
        dateStyle: "medium",
        timeZone: "UTC",
      });
    }
    function L(e, t) {
      return o("WAWebHatchJsonReaders").trimToNull(
        o("WAWebHatchJsonReaders").readTrimmedString(e, t),
      );
    }
    ((l.readsHatchConnectorFile = p), (l.decodeHatchConnectorFile = _));
  },
  98,
);
