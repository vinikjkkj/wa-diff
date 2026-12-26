__d(
  "AdsExperimentsFunnelLogger",
  ["Bootloader", "FBLogger", "Random", "performanceAbsoluteNow", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["event_name"],
      s,
      u = 0.01,
      c = new Set(),
      d = (function () {
        function t() {
          ((this.$1 = new Map()),
            (this.$2 = Promise.resolve(null)),
            (this.$3 = new Map()),
            (this.$4 = { event_name: null }),
            (this.$5 = new Map()),
            (this.$6 = []),
            (this.$7 = null));
        }
        ((t.withoutAccountID = function () {
          return new t().$8();
        }),
          (t.withAccountID = function (n) {
            return new t().setAdAccountID(n);
          }),
          (t.logCreationAction = function (t, n) {
            var e = n === void 0 ? {} : n,
              o = e.isDeprecated,
              a = o === void 0 ? !1 : o,
              i = e.logOnce,
              l = i === void 0 ? !1 : i,
              u = e.unlessAttemptOpen,
              c = u === void 0 ? !1 : u,
              d = Math.floor((s || (s = r("performanceAbsoluteNow")))());
            r("promiseDone")(
              new Promise(function (e) {
                return r("Bootloader").loadModules(
                  ["AdsExperimentsCreationFunnelLogger"],
                  function (n) {
                    e(n.log(t, d, a, l, c));
                  },
                  "AdsExperimentsFunnelLogger",
                );
              }),
            );
          }));
        var n = t.prototype;
        return (
          (n.$8 = function () {
            return (
              (this.$2 = new Promise(function (e) {
                return r("Bootloader").loadModules(
                  ["AdsAccountStore"],
                  function (t) {
                    return e(t.getSelectedAccountID());
                  },
                  "AdsExperimentsFunnelLogger",
                );
              })),
              this
            );
          }),
          (n.log = function () {
            r("promiseDone")(this.$9(!1));
          }),
          (n.logOnce = function () {
            r("promiseDone")(this.$9(!0));
          }),
          (n.logOnceWithDownsampling = function () {
            o("Random").random() < u && r("promiseDone")(this.$9(!0));
          }),
          (n.$9 = async function (n) {
            var t = String(
                Math.floor((s || (s = r("performanceAbsoluteNow")))()),
              ),
              o = this.$4,
              a = o.event_name,
              i = babelHelpers.objectWithoutPropertiesLoose(o, e),
              l = a;
            l == null &&
              (r("FBLogger")("ads_experiments").mustfix(
                "AdsExperimentsFunnelLogger event being logged without event name",
              ),
              (l = "UNKNOWN"));
            var u = await this.$2;
            if (
              (await Promise.all(this.$6),
              !!(await m({
                adAccountID: u,
                actionParams: this.$1,
                eventName: l,
                funnelParams: this.$5,
                logOnce: n,
              })))
            ) {
              var c = babelHelpers.extends(
                  { ad_account_id: u, client_event_time_ms: t },
                  i,
                  {
                    event_name: l,
                    action_params: Object.fromEntries(this.$1),
                    additive_funnel_params: Object.fromEntries(this.$3),
                    funnel_params: Object.fromEntries(this.$5),
                  },
                ),
                d = this.$7;
              await new Promise(function (e) {
                return r("Bootloader").loadModules(
                  ["adsExperimentsLogEvent"],
                  function (t) {
                    e(t(c, d));
                  },
                  "AdsExperimentsFunnelLogger",
                );
              });
            }
          }),
          (n.addActionParam = function (t, n) {
            return (this.$6.push(p({ key: t, map: this.$1, value: n })), this);
          }),
          (n.addFunnelParams = function (t, n) {
            return (this.$6.push(p({ key: t, map: this.$5, value: n })), this);
          }),
          (n.markEnd = function () {
            return ((this.$4.session_marker = "end"), this);
          }),
          (n.markStart = function () {
            return ((this.$4.session_marker = "start"), this);
          }),
          (n.setEventName = function (t) {
            return ((this.$4.event_name = t), this);
          }),
          (n.setClientEventTimeMS = function (t) {
            return ((this.$4.client_event_time_ms = String(t)), this);
          }),
          (n.setSecondaryOrder = function (t) {
            var e = typeof t == "number" ? String(t) : t;
            return ((this.$4.secondary_order = e), this);
          }),
          (n.addAdditiveFunnelParam = function (t, n) {
            return (this.$3.set(t, n), this);
          }),
          (n.setAdAccountID = function (t) {
            return ((this.$4.ad_account_id = t), this);
          }),
          (n.setFunnels = function (t) {
            var e = Array.isArray(t) ? t : [t];
            return ((this.$4.funnels = e), this);
          }),
          (n.setHideFromFunnelUI = function (t) {
            return ((this.$4.hide_from_funnel_ui = t), this);
          }),
          (n.setIsLegacy = function (t) {
            return ((this.$4.is_legacy = t), this);
          }),
          (n.setStackTrace = function (t) {
            return ((this.$4.stack_trace = t), this);
          }),
          (n.setAction = function (t) {
            return this.setEventName(t);
          }),
          (n.addActionPayload = function (t, n) {
            return this.addActionParam(t, n);
          }),
          (n.addFunnelPayload = function (t, n) {
            return this.addFunnelParams(t, n);
          }),
          (n.setIsDeprecated = function (t) {
            return ((this.$4.is_deprecated = t), this);
          }),
          (n.setDebugEventSubTitle = function (t) {
            return ((this.$7 = t), this);
          }),
          t
        );
      })();
    async function m(e) {
      var t = e.actionParams,
        n = e.adAccountID,
        o = e.eventName,
        a = e.funnelParams,
        i = e.logOnce;
      if (i !== !0) return Promise.resolve(!0);
      var l = await new Promise(function (e) {
        return r("Bootloader").loadModules(
          ["jsObjectHash"],
          function (r) {
            var i = r({
                adAccountID: n,
                eventName: o,
                action_params: Object.fromEntries(t),
                funnel_params: Object.fromEntries(a),
              }),
              l = c.has(i);
            (c.add(i), e(l));
          },
          "AdsExperimentsFunnelLogger",
        );
      });
      return !l;
    }
    function p(e) {
      var t = e.key,
        n = e.map,
        o = e.value;
      return new Promise(function (e) {
        return r("Bootloader").loadModules(
          ["adsExperimentsLoggerUnmixValue"],
          function (r) {
            (n.set(t, r(o)), e());
          },
          "AdsExperimentsFunnelLogger",
        );
      });
    }
    l.default = d;
  },
  98,
);
