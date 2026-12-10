__d(
  "WAWebOHAIKeyConfigProvider",
  [
    "Hpke",
    "WAHex",
    "WALogger",
    "WATimeUtils",
    "WAWebFetchOHAIKeyConfigJob",
    "WAWebNewsletterRpcUtils",
    "WAWebOHAIUserPrefs",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 3600;
    async function d(t) {
      var n = t === void 0 ? {} : t,
        r = n.sendLogs,
        a = r === void 0 ? !0 : r,
        i = await m();
      if (i == null) {
        var l = o("WALogger").ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[OHAI] Failed to retrieve OHAI key",
            ])),
        );
        return (a && l.sendLogs("ohai-retrieve-failed"), null);
      }
      var c = o("Hpke").AeadID.cast(i.aeadId),
        d = o("Hpke").KdfID.cast(i.kdfId),
        p = o("Hpke").KemID.cast(i.kemId),
        _ = i.keyId;
      if (c == null || d == null || p == null || _ == null) {
        var f = o("WALogger").ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[OHAI] Failed to cast OHAI parameters",
            ])),
        );
        return (a && f.sendLogs("ohai-cast-failed"), null);
      }
      try {
        return {
          aeadId: c,
          kdfId: d,
          kemId: p,
          keyId: _,
          expirationDate: i.expirationDate,
          publicKey: new Uint8Array(o("WAHex").parseHex(i.publicKey)),
        };
      } catch (e) {
        var g = o("WALogger").ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[OHAI] Failed to parse OHAI key config",
            ])),
        );
        return (a && g.sendLogs("ohai-parse-failed"), null);
      }
    }
    async function m() {
      var e = o("WAWebOHAIUserPrefs").getOHAIKeyConfig();
      if (e != null && p(e)) return e;
      var t = await o("WAWebNewsletterRpcUtils").runWithBackoff(function () {
        return o("WAWebFetchOHAIKeyConfigJob").mexFetchOHAIKeyConfig();
      });
      return (t != null && o("WAWebOHAIUserPrefs").setOHAIKeyConfig(t), t);
    }
    function p(e) {
      return e.expirationDate - c > o("WATimeUtils").unixTime();
    }
    l.provideOHAIKeyConfig = d;
  },
  98,
);
