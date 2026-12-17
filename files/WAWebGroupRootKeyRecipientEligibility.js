__d(
  "WAWebGroupRootKeyRecipientEligibility",
  ["WALogger", "WAWebApiDeviceList", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 99;
    function u(e) {
      return e.server !== "bot" && !e.isBot() && !e.isHosted();
    }
    async function c(e) {
      return d(e.values());
    }
    async function d(e) {
      var t = e.next();
      return t.done === !0 || ((await m(t.value)) && (await d(e)));
    }
    async function m(t) {
      if (!u(t)) return !0;
      try {
        var n = await o("WAWebApiDeviceList").getDeviceIds([t]),
          a = n[0];
        return (
          a != null &&
          a.devices.length > 0 &&
          a.devices.every(function (e) {
            return e.isHosted === !0 || e.id === s;
          })
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] could not check a past-key recipient's devices",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    ((l.isEligibleRootKeyRecipient = u), (l.hasNoEligibleRootKeyPeer = c));
  },
  98,
);
