__d(
  "WAWebPageLoadTierStats",
  ["CometQPLPayloadStore", "Env", "performance"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Map([
        ["avif", "img"],
        ["css", "css"],
        ["gif", "img"],
        ["ico", "img"],
        ["jpeg", "img"],
        ["jpg", "img"],
        ["js", "js"],
        ["mjs", "js"],
        ["otf", "font"],
        ["png", "img"],
        ["svg", "img"],
        ["ttf", "font"],
        ["webp", "img"],
        ["woff", "font"],
        ["woff2", "font"],
      ]);
    function c() {
      var e = d(),
        t = m(),
        n = p(t),
        r = {},
        o = {
          cache_count: 0,
          cache_rate: 0,
          decoded_body_size: 0,
          encoded_body_size: 0,
          total_count: 0,
          transfer_size: 0,
        };
      for (var a of e) {
        var i = a.refs,
          l = a.url,
          s = n.get(R(l));
        if (s) {
          ((o.decoded_body_size += s.decodedBodySize),
            (o.encoded_body_size += s.encodedBodySize),
            (o.transfer_size += +s.transferSize),
            (o.total_count += 1),
            +s.transferSize == 0 && (o.cache_count += 1));
          for (var u of i) {
            var c,
              f,
              g = u + "_start",
              h = u + "_end";
            ((r[g] = Math.min(
              s.requestStart,
              (c = r[g]) != null ? c : Number.POSITIVE_INFINITY,
            )),
              (r[h] = Math.max(
                s.responseEnd,
                (f = r[h]) != null ? f : Number.NEGATIVE_INFINITY,
              )));
          }
        }
      }
      return (
        o.total_count > 0 &&
          (o.cache_rate = Math.round((o.cache_count / o.total_count) * 100)),
        [r, babelHelpers.extends({}, o, _(e, t))]
      );
    }
    function d() {
      var e = o("CometQPLPayloadStore").getPayloadMap();
      if (!e) return [];
      var t = Object.values(e).at(0);
      return t ? Object.values(t) : [];
    }
    function m() {
      return typeof (e || (e = r("performance"))).getEntriesByType != "function"
        ? []
        : (e || (e = r("performance"))).getEntriesByType("resource");
    }
    function p(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n = R(e.name);
          t.set(n, e);
        }),
        t
      );
    }
    function _(e, t) {
      var n = f(e),
        r = g(),
        o = C(),
        a = new Set();
      for (var i of t) {
        var l,
          s = R(i.name),
          u = S(s);
        if (!(u == null || a.has(s) || !n.has(u.host))) {
          a.add(s);
          var c = o.has("" + u.host + u.pathname)
            ? r.dictionary
            : (l = r[b(u.pathname)]) != null
              ? l
              : r.other;
          y(c, i);
        }
      }
      return v(r);
    }
    function f(e) {
      var t = new Set();
      for (var n of e) {
        var r,
          o = n.url,
          a = (r = S(o)) == null ? void 0 : r.host;
        a != null && t.add(a);
      }
      return t;
    }
    function g() {
      return {
        css: h(),
        dictionary: h(),
        font: h(),
        img: h(),
        js: h(),
        other: h(),
      };
    }
    function h() {
      return {
        count: 0,
        dcbCount: 0,
        decodedBodySize: 0,
        encodedBodySize: 0,
        transferSize: 0,
      };
    }
    function y(e, t) {
      ((e.count += 1),
        Reflect.get(t, "contentEncoding") === "dcb" && (e.dcbCount += 1),
        (e.decodedBodySize += t.decodedBodySize),
        (e.encodedBodySize += t.encodedBodySize),
        (e.transferSize += +t.transferSize));
    }
    function C() {
      var e = new Set();
      for (var t of [
        (s || (s = r("Env"))).wa_web_rsrc_shared_dictionary_url,
        (s || (s = r("Env"))).wa_web_rsrc_shared_dictionary_css_url,
      ]) {
        var n = t != null ? S(t) : null;
        n != null && e.add("" + n.host + n.pathname);
      }
      return e;
    }
    function b(e) {
      var t,
        n = e.slice(e.lastIndexOf(".") + 1).toLowerCase();
      return (t = u.get(n)) != null ? t : "other";
    }
    function v(e) {
      return {
        static_css_count: e.css.count,
        static_css_dcb_count: e.css.dcbCount,
        static_css_decoded_body_size: e.css.decodedBodySize,
        static_css_encoded_body_size: e.css.encodedBodySize,
        static_css_transfer_size: e.css.transferSize,
        static_dictionary_count: e.dictionary.count,
        static_dictionary_decoded_body_size: e.dictionary.decodedBodySize,
        static_dictionary_encoded_body_size: e.dictionary.encodedBodySize,
        static_dictionary_transfer_size: e.dictionary.transferSize,
        static_font_count: e.font.count,
        static_font_decoded_body_size: e.font.decodedBodySize,
        static_font_encoded_body_size: e.font.encodedBodySize,
        static_font_transfer_size: e.font.transferSize,
        static_img_count: e.img.count,
        static_img_decoded_body_size: e.img.decodedBodySize,
        static_img_encoded_body_size: e.img.encodedBodySize,
        static_img_transfer_size: e.img.transferSize,
        static_js_count: e.js.count,
        static_js_dcb_count: e.js.dcbCount,
        static_js_decoded_body_size: e.js.decodedBodySize,
        static_js_encoded_body_size: e.js.encodedBodySize,
        static_js_transfer_size: e.js.transferSize,
        static_other_count: e.other.count,
        static_other_decoded_body_size: e.other.decodedBodySize,
        static_other_encoded_body_size: e.other.encodedBodySize,
        static_other_transfer_size: e.other.transferSize,
      };
    }
    function S(e) {
      try {
        return new URL(e);
      } catch (e) {
        return null;
      }
    }
    function R(e) {
      return e.split("#")[0];
    }
    l.getTierStats = c;
  },
  98,
);
