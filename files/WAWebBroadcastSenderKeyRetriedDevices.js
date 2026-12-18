__d(
  "WAWebBroadcastSenderKeyRetriedDevices",
  ["WAWebUserPrefsKeys", "justknobx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      try {
        return r("justknobx")._("2004");
      } catch (e) {
        return !0;
      }
    }
    function s(e) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = {};
      return (
        Object.keys(e).forEach(function (n) {
          var r = e[n];
          Array.isArray(r) &&
            (t[n] = r.filter(function (e) {
              return typeof e == "string";
            }));
        }),
        t
      );
    }
    async function u(t) {
      if (!e()) return {};
      var n = await t.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
          .BROADCAST_SENDER_KEY_RETRIED_DEVICES,
      );
      return s(n == null ? void 0 : n.value);
    }
    async function c(t, n) {
      e() &&
        (await t.createOrReplace({
          key: o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
            .BROADCAST_SENDER_KEY_RETRIED_DEVICES,
          value: n,
        }));
    }
    function d(e, t, n) {
      var r = babelHelpers.extends({}, e);
      return (n.length === 0 ? delete r[t] : (r[t] = [].concat(n)), r);
    }
    ((l.isRetriedDeviceRotationEnabled = e),
      (l.readRetriedDevices = u),
      (l.writeRetriedDevices = c),
      (l.withListRetriedDevices = d));
  },
  98,
);
