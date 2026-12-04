__d(
  "WAWebUpdateMeLidUtils",
  [
    "WALogger",
    "WAWebCanonicalGating",
    "WAWebCanonicalUtils",
    "WAWebUserPrefsMeUser",
    "cr:18917",
    "justknobx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(t) {
      var n = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1);
      if (!(n == null && t == null)) {
        if (n == null && t != null) {
          if (!t.isLid()) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "updateMeLid: login success lid is not a lid, ignoring it",
                  ])),
              )
              .sendLogs("self-lid-not-a-lid-on-login");
            return;
          }
          o("WAWebUserPrefsMeUser").setMeLid(t);
          return;
        }
        if (!(n != null && t == null)) {
          var a = r("nullthrows")(n),
            i = r("nullthrows")(t);
          if (!a.equals(i)) {
            if (!d()) {
              (o("WAWebUserPrefsMeUser").setMeLid(i), m());
              return;
            }
            var l = a.isSameAccountAndAddressingMode(i);
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "updateMeLid: login success lid does not match the paired lid (same account: ",
                    "), keeping the paired lid",
                  ])),
                l,
              )
              .sendLogs("self-lid-mismatch-on-login");
          }
        }
      }
    }
    function d() {
      try {
        return r("justknobx")._("8919");
      } catch (e) {
        return (
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "updateMeLid: keep paired self lid knob is unreadable, keeping the paired lid",
              ])),
          ),
          !0
        );
      }
    }
    function m() {
      if (o("WAWebCanonicalGating").isCanonicalAuthV2Enabled()) {
        var e = o("WAWebCanonicalUtils").getCanonicalIssuance();
        (o("WAWebCanonicalUtils").markCanonicalRejected(e),
          n("cr:18917") != null &&
            n("cr:18917").refreshCanonicalCredentials({
              reason: "rejected",
              seen: e,
            }));
      }
    }
    l.updateMeLid = c;
  },
  98,
);
