__d(
  "WAWebHatchConnectorOrderPriceChange",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = /[0-9.,]*[0-9][0-9.,]*/,
      l = /^(?:[0-9]+(?:\.[0-9]{1,2})?|[0-9]{1,3}(?:,[0-9]{3})+\.[0-9]{1,2})$/,
      s =
        /(?:[\x2D0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\u2212\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9])/,
      u =
        /(?:[0-9\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9])/,
      c = /^\s*(?:ea|each)\.?\s*$/i,
      d =
        /^([A-Z]{3}[ \u00A0]+|\$)((?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]{1,2})?)$/,
      m = 32;
    function p(e) {
      if (e.previousPrice == null) return null;
      if (e.priceChangeText != null)
        return { kind: "text", text: e.priceChangeText };
      var t = y(e.previousPrice),
        n = y(e.unitPrice);
      return t == null || n == null || !g(t, n)
        ? { kind: "updated" }
        : (function (e) {
            {
              var t = e;
              if (t > 0) return { amount: b(n.prefix, t), kind: "increase" };
            }
            {
              var r = e;
              if (r < 0) return { amount: b(n.prefix, -r), kind: "decrease" };
            }
            return { kind: "updated" };
          })(n.cents - t.cents);
    }
    function _(e, t) {
      if (e === t) return !0;
      var n = f(e);
      return n != null && n === f(t);
    }
    function f(e) {
      var t = Array.from(e).length <= m ? d.exec(e) : null;
      if (t == null) return null;
      var n = t[2].replaceAll(",", "").split("."),
        r = n[0],
        o = n[1],
        a = o === void 0 ? "" : o;
      return (
        t[1].trim() +
        " " +
        r.replace(/^0+(?=[0-9])/, "") +
        "." +
        a.padEnd(2, "0")
      );
    }
    function g(e, t) {
      return e.prefix === t.prefix && h(e.suffix) === h(t.suffix);
    }
    function h(e) {
      return c.test(e) ? "" : e.trim();
    }
    function y(t) {
      var n,
        r = (n = t == null ? void 0 : t.trim()) != null ? n : "",
        o = e.exec(r);
      if (o == null || !l.test(o[0])) return null;
      var a = r.slice(0, o.index).trim(),
        i = r.slice(o.index + o[0].length);
      if (s.test(a) || u.test(i)) return null;
      var c = C(o[0]);
      return Number.isSafeInteger(c)
        ? { cents: c, prefix: a, suffix: i }
        : null;
    }
    function C(e) {
      var t = e.replaceAll(",", "").split("."),
        n = t[0],
        r = t[1],
        o = r === void 0 ? "" : r;
      return Number(n) * 100 + Number(o.padEnd(2, "0"));
    }
    function b(e, t) {
      var n = Math.floor(t / 100).toLocaleString("en-US"),
        r = String(t % 100).padStart(2, "0");
      return "" + e + n + "." + r;
    }
    ((i.hatchConnectorOrderPriceChange = p),
      (i.isSameHatchConnectorOrderAmount = _));
  },
  66,
);
