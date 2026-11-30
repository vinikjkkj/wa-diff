__d(
  "TimeSliceInteraction",
  [
    "ArtilleryComponentSaverOptionsStatic",
    "ArtilleryTraceIDUtils",
    "ErrorGuard",
    "ErrorPubSub",
    "FBLogger",
    "ProfilingCounters",
    "ProfilingCountersStore",
    "Random",
    "ResourceTimingsStore",
    "ResourceTypes",
    "TSIAdsReliabilityHook",
    "TimeSlice",
    "TimeSliceInteractionBootloadForPost",
    "TimeSliceInteractionReliability",
    "TimeSliceInteractionSV",
    "TimingAnnotations",
    "Visibility",
    "err",
    "performance",
    "performanceAbsoluteNow",
    "performanceNavigationStart",
    "requestIdleCallbackAcrossTransitions",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = { pointGroup: null, type: null, isPointOfInterest: null },
      p = new Map(),
      _ = new Map(),
      f = new (r("TimingAnnotations").EmptyTimingAnnotations)(),
      g = new (r("TimingAnnotations").EmptyTraceTimingAnnotations)(),
      h = "artillery_javascript_actions";
    function y(e) {
      var t = "visibility_state_" + e,
        n = { isPointOfInterest: !0, pointGroup: "visibility_state_changes" };
      return function () {
        return E.informGlobally(t, n);
      };
    }
    if (r("Visibility") && r("Visibility").addListener) {
      var C;
      ((C = r("Visibility")).addListener(C.HIDDEN, y("hidden")),
        C.addListener(C.VISIBLE, y("visible")));
    }
    function b(e) {
      if (r("Visibility")) {
        var t = r("Visibility").isHidden()
          ? r("Visibility").HIDDEN
          : r("Visibility").VISIBLE;
        e.inform("visibility_state_" + t, {
          pointGroup: "visibility_state_changes",
        });
      }
    }
    function v(e) {
      var t = r("TimeSliceInteractionSV").interaction_to_coinflip,
        n = Object.prototype.hasOwnProperty.call(t, e)
          ? t[e]
          : r("TimeSliceInteractionSV").default_rate,
        a = !1;
      o("Random").coinflip(n) && (a = !0);
      var i = 0;
      return (
        a ? (i = 1 / n) : n === 0 ? (i = 0) : (i = 1 - 1 / n),
        { enabled: a, probability: i }
      );
    }
    function S() {
      return _.size !== 0;
    }
    function R(e) {
      return babelHelpers.extends({}, e, {
        annotations: e.annotations.prepareToSend(),
      });
    }
    function L(e, t) {
      var n = (
          d || (d = o("ProfilingCountersStore"))
        ).getNestedTotalsByAttributions(t, e),
        r = n.attributed,
        a = n.unattributed,
        i = {};
      for (var l of Object.entries(r)) {
        var s = l[0],
          u = l[1];
        i["internal:" + s] = u;
      }
      for (var c of Object.entries(a)) {
        var m = c[0],
          p = c[1];
        i["external:" + m] = p;
      }
      return i;
    }
    var E = (function () {
      function n(t, n) {
        var a = this;
        (n === void 0 && (n = !1),
          (this.$2 = null),
          (this.$4 = !0),
          (this.$5 = []),
          (this.$6 = !1),
          (this.$7 = []),
          (this.$8 = []),
          (this.$9 = new (r("TimingAnnotations").TraceTimingAnnotations)()),
          (this.$11 = null),
          (this.$16 = {}));
        var i = v(t),
          l = i.enabled,
          u = i.probability;
        ((this.$1 = t),
          (this.$12 = u),
          (this.$10 = n
            ? r("performanceNavigationStart")()
            : (e || (e = r("performanceAbsoluteNow")))()),
          (this.$15 = new Map()));
        var c = this.inform("trace_started", {
          type: 3,
          pointGroup: "e2e",
          isPointOfInterest: !0,
          ts: this.$10,
        });
        if (
          ((s || (s = r("performance"))) &&
            (s || (s = r("performance"))).now &&
            c.addStringAnnotation(
              "offset_from_start_of_req_ms",
              (s || (s = r("performance"))).now().toString(),
            ),
          b(this),
          _.set(this, []),
          this.isEnabledAndNotDone() &&
            (this.$3 = r("ArtilleryTraceIDUtils").newTraceId()),
          !l)
        )
          this.disable(!0);
        else if (this.isEnabledAndNotDone()) {
          var m = r("ProfilingCounters").getObserver().expressInterest();
          (this.$8.push(m),
            (this.$13 = (d || (d = o("ProfilingCountersStore")))
              .getInstance()
              .open()),
            (this.$14 = r("TimeSlice").getBuffer().open()),
            this.$8.push(function () {
              (a.$14 && a.$14.close(), a.$13 && a.$13.close());
            }));
        }
        o("TimeSliceInteractionReliability").bumpLifecycleCounter(
          "starting",
          t,
          "full",
        );
      }
      ((n.create = function (t, r) {
        r === void 0 && (r = !1);
        var e = new n(t, r);
        return (
          e.trace().addStringAnnotation("initiatorType", "manually_ended"),
          e
        );
      }),
        (n.informGlobally = function (n, o) {
          if (!S()) return f;
          var t = (e || (e = r("performanceAbsoluteNow")))(),
            a = new (r("TimingAnnotations"))(),
            i = babelHelpers.extends(
              {
                ts: t,
                name: n,
                annotations: a,
                guardStack: r("TimeSlice").getGuardNameStack(),
              },
              m,
              o,
            );
          return (
            a.addStringAnnotation("global_point", "1"),
            _.forEach(function (e) {
              return e.push(i);
            }),
            a
          );
        }));
      var a = n.prototype;
      return (
        (a.recordWithExtraSaver = function (t, n, r) {
          if (this.isEnabled()) {
            var e = this.$15.get(t) || {};
            (n != null && r != null && (e[n] = r), this.$15.set(t, e));
          }
          return this;
        }),
        (a.inform = function (n, o) {
          if (!this.isEnabledAndNotDone()) return f;
          var t = o == null ? void 0 : o.ts,
            a =
              t != null && t !== 0
                ? t
                : (e || (e = r("performanceAbsoluteNow")))(),
            i = new (r("TimingAnnotations"))(),
            l = this.isEnabledAndNotDone()
              ? r("TimeSlice").getGuardNameStack()
              : [];
          return (
            this.$7.push(
              babelHelpers.extends(
                { ts: a, name: n, annotations: i, guardStack: l },
                m,
                o,
              ),
            ),
            i
          );
        }),
        (a.informPointWithOverride = function (n, o) {
          var t = (e || (e = r("performanceAbsoluteNow")))();
          if (!this.isEnabledAndNotDone() || !this.$16) return f;
          var a = this.isEnabledAndNotDone()
              ? r("TimeSlice").getGuardNameStack()
              : [],
            i = this.$16[n];
          if (i) ((i.ts = t), (i.guardStack = a), Object.assign(i, o || {}));
          else {
            var l = new (r("TimingAnnotations"))();
            this.$16[n] = babelHelpers.extends(
              { ts: t, name: n, annotations: l, guardStack: a },
              m,
              o,
            );
          }
          return this.$16[n].annotations;
        }),
        (a.invokeWithProfiling = function (n, o) {
          if (!this.isEnabledAndNotDone()) return o();
          var e = this.inform("start_" + n);
          this.$5.push(e);
          var a = (c || (c = r("ErrorGuard"))).applyWithGuard(o, t, [], {
            name: n,
          });
          return (this.inform("finished_" + n), this.$5.pop(), a);
        }),
        (a.getCurrentInvocation = function () {
          return this.isEnabledAndNotDone()
            ? this.$5.length < 1
              ? f
              : this.$5[this.$5.length - 1]
            : f;
        }),
        (a.finish = function (n) {
          var t = this;
          if (
            (this.$17(
              n === !0 ? "client_tsi_finish_on_unload" : "client_tsi_finish",
            ),
            !!this.$4)
          ) {
            if (n === !0 && this.$11) {
              this.$11();
              return;
            }
            if (this.$6)
              r("FBLogger")("TimeSliceInteraction").warn(
                "Trace was already marked as ended",
              );
            else {
              (b(this),
                o("TimeSliceInteractionReliability").bumpLifecycleCounter(
                  "finishing",
                  this.$1,
                  "full",
                ),
                this.inform("trace_ended", {
                  type: 4,
                  pointGroup: "e2e",
                  isPointOfInterest: !0,
                }));
              var a = this.isEnabledAndNotDone();
              a &&
                this.trace().addStringAnnotation("weight", "" + 1 / this.$12);
              var i = navigator == null ? void 0 : navigator.connection;
              if (i != null) {
                var l = i.downlink,
                  s = i.effectiveType,
                  u = i.rtt;
                (typeof l == "number" &&
                  this.trace().addStringAnnotation(
                    "browser_downlink_megabits",
                    l.toString(),
                  ),
                  typeof u == "number" &&
                    this.trace().addStringAnnotation(
                      "browser_rtt_ms",
                      u.toString(),
                    ),
                  typeof s == "string" &&
                    this.trace().addStringAnnotation(
                      "browser_effective_connection_type",
                      s,
                    ));
              }
              var c = (e || (e = r("performanceAbsoluteNow")))(),
                d = _.get(this);
              _.delete(this);
              var m = this.$13 != null ? this.$13.close() : [],
                p = this.$14 != null ? this.$14.close() : [],
                f = this.$14 != null ? this.$14.hasOverflown() : !1,
                g = this.$14 != null ? this.$14.getOverflowSize() : 0;
              if (a) {
                var h = function () {
                  (a && t.$18(c, d, m, p, f, g), t.$19());
                };
                n === !0
                  ? h()
                  : (this.$11 = function () {
                      return r("requestIdleCallbackAcrossTransitions")(
                        function () {
                          return h();
                        },
                      );
                    });
              }
              (this.$11 && this.$11(), (this.$6 = !0));
            }
          }
        }),
        (a.trace = function () {
          return this.$4 ? this.$9 : g;
        }),
        (a.getTraceID = function () {
          return this.$4 ? this.$3 : null;
        }),
        (a.isEnabled = function () {
          return this.$4;
        }),
        (a.disable = function (t) {
          (t === void 0 && (t = !1),
            _.delete(this),
            !t &&
              this.$4 &&
              o("TimeSliceInteractionReliability").bumpLifecycleCounter(
                "disabled",
                this.$1,
                "full",
              ),
            (this.$4 = !1),
            this.$19());
        }),
        (a.receiveAsyncResponse = function (t) {
          return (
            t != null && t.artillery_info && this.isEnabledAndNotDone()
              ? this.$20(t.artillery_info.artillery_join_points)
              : this.disable(),
            this
          );
        }),
        (a.addArtilleryIDHeader = function (t) {
          return (
            this.$4 &&
              t.setRequestHeader(
                "X-ARTILLERY-REQ-METADATA",
                JSON.stringify({ trace_id: this.$3 }),
              ),
            this
          );
        }),
        (a.$20 = function (t) {
          return this.isEnabledAndNotDone() ? ((this.$2 = t), this) : this;
        }),
        (a.$18 = function (t, n, a, i, l, u) {
          var e = this;
          if ((this.$17("client_tsi_post_start"), !!this.isEnabled())) {
            var c = n != null ? this.$7.concat(n) : this.$7;
            c.push.apply(c, Object.values(this.$16));
            var m = c.map(R),
              p = [],
              _ = new Map(this.$15.entries());
            r("TimeSliceInteractionBootloadForPost")(
              function (n, c, f, g, y, C) {
                (e.$17("client_tsi_post_ready"),
                  o("TimeSliceInteractionReliability").bumpLifecycleCounter(
                    "posting",
                    e.$1,
                    "full",
                  ));
                var b = g.getMetrics(
                  e.$10,
                  t,
                  i,
                  (d || (d = o("ProfilingCountersStore"))).toMap(a),
                  {
                    includeRefTreeIDs: !0,
                    counterFunction: function (t) {
                      return L(p, t);
                    },
                  },
                );
                (e.$9.addStringAnnotation(
                  "overflown_timeslice_buffer",
                  l ? "1" : "0",
                ),
                  e.$9.addStringAnnotation(
                    "overflown_timeslice_entry_count",
                    "" + u,
                  ));
                var v;
                if (
                  (s || (s = r("performance"))) &&
                  (s || (s = r("performance"))).timing &&
                  (s || (s = r("performance"))).timing.navigationStart
                ) {
                  var S = i.length > 0 ? i[0].begin : null,
                    R = f.getMetrics(
                      S != null && S < e.$10 ? S : e.$10,
                      {},
                      null,
                      t,
                      !0,
                      !0,
                    );
                  v = R.data;
                  var E = R.diagnostics;
                  (E &&
                    (e.$9.addStringAnnotation(
                      "number_of_valid_entries",
                      E.numValidEntries.toString(),
                    ),
                    e.$9.addStringAnnotation(
                      "number_of_success_metrics",
                      E.numSuccessfulMetrics.toString(),
                    )),
                    Object.values(v).forEach(function (e) {
                      return e.forEach(function (e) {
                        var t = e.desc,
                          n = e.type,
                          a = null;
                        ((n === r("ResourceTypes").JS ||
                          n === r("ResourceTypes").CSS ||
                          n === r("ResourceTypes").XHR) &&
                          (a = o("ResourceTimingsStore").getAnnotationsFor(
                            n,
                            t,
                          )),
                          (e.annotations = a));
                      });
                    }));
                } else v = {};
                var k = {};
                _.forEach(function (e, t) {
                  var n = r("ArtilleryComponentSaverOptionsStatic").options[t],
                    o = !!(n && n.shouldCompress);
                  if (o) {
                    var a = y.compressStringToSnappy(JSON.stringify(e));
                    if (a != null) {
                      k[t] = { data: a, isCompressed: !0 };
                      return;
                    }
                  }
                  k[t] = { isCompressed: !1, data: e };
                });
                var I = C.addCommonValues({
                    trace_id: e.$3,
                    join_points: e.$2,
                    action_name: e.$1,
                    points: m,
                    traceAnnotations: e.$9.prepareToSend(),
                    timeslices: g.formatMetricsForTransport(b),
                    resource_timings: v,
                    extra_savers: k,
                  }),
                  T = r("TimeSliceInteractionSV").compression_enabled
                    ? e.$21(y, I)
                    : I;
                n.post(h, T, { compress: !1 });
              },
            );
          }
        }),
        (a.$21 = function (t, n) {
          var e = [
              "points",
              "timeslices",
              "resource_timings",
              "sampler_profile",
            ],
            r = {};
          return (
            e.forEach(function (e) {
              var o = n[e];
              if (o != null) {
                var a = JSON.stringify(o),
                  i = t.compressStringToSnappy(a);
                i !== null && ((r[e] = i), delete n[e]);
              }
            }),
            babelHelpers.extends({}, n, { miny: r })
          );
        }),
        (a.$19 = function () {
          ((this.$7 = []),
            this.$8 &&
              (this.$8.forEach(function (e) {
                return e();
              }),
              (this.$8 = [])),
            (this.$16 = {}),
            (this.$11 = null),
            (this.$15 = new Map()));
        }),
        (a.isEnabledAndNotDone = function () {
          return this.$4 && !this.$6;
        }),
        (a.isDone = function () {
          return this.$6;
        }),
        (a.$17 = function (t) {
          o("TSIAdsReliabilityHook").event(this.$1, t, this.getTraceID());
        }),
        n
      );
    })();
    l.default = E;
  },
  98,
);
