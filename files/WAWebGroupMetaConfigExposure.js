__d(
  "WAWebGroupMetaConfigExposure",
  [
    "WALogger",
    "WAWebEventEmitter",
    "WAWebGroupJoinRequestMetricUtils",
    "WAWebGroupMetaConfigUnit",
    "WAWebJidToWid",
    "WAWebWaMcClientExposureWamEvent",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(r("WAWebEventEmitter")),
      u = new s(),
      c = "wa",
      d = new Set(),
      m = [];
    function p(t, n, r) {
      var a = t + "|" + r;
      d.has(a) ||
        (d.add(a),
        (m = [].concat(m, [{ groupJid: t, key: n, logId: r }])),
        h(),
        g(t, r),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] exposure: ",
              "",
            ])),
          n,
        ));
    }
    function _() {
      return m;
    }
    function f() {
      (d.clear(), (m = []), h());
    }
    function g(e, t) {
      var n = o("WAWebGroupJoinRequestMetricUtils")
          .getSanitizedJid(o("WAWebJidToWid").groupJidToWid(e))
          .split("@"),
        r = n[0];
      new (o("WAWebWaMcClientExposureWamEvent").WaMcClientExposureWamEvent)(
        babelHelpers.extends(
          { mcLoggingId: t },
          r === "" ? {} : { mcUnitId: r },
          {
            mcUnitType: o("WAWebGroupMetaConfigUnit")
              .META_CONFIG_GROUP_UNIT_TYPE,
            mcUniverse: c,
          },
        ),
      ).commit();
    }
    function h() {
      queueMicrotask(function () {
        u.trigger("change");
      });
    }
    ((l.GroupMetaConfigExposureEvents = u),
      (l.logGroupMetaConfigExposure = p),
      (l.getLoggedGroupMetaConfigExposures = _),
      (l.clearGroupMetaConfigExposures = f));
  },
  98,
);
