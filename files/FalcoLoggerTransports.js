__d(
  "FalcoLoggerTransports",
  [
    "AnalyticsCoreData",
    "Banzai",
    "ExecutionEnvironment",
    "FBLogger",
    "FalcoRelayTransport",
    "FalcoUtils",
    "ODS",
    "PersistedQueue",
    "Queue",
    "RequestStreamCommonRequestStreamCommonTypes",
    "WebSession",
    "performanceAbsoluteNow",
    "promiseDone",
    "requireDeferredForDisplay",
    "uuidv4",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = r("requireDeferredForDisplay")(
        "TransportSelectingClientSingletonConditional",
      ).__setRef("FalcoLoggerTransports"),
      g = 5 * 1024,
      h =
        (e = (m || (m = r("AnalyticsCoreData"))).max_delay_br_queue) != null
          ? e
          : 60 * 1e3,
      y =
        (s = (m || (m = r("AnalyticsCoreData")))
          .max_delay_br_queue_immediate) != null
          ? s
          : 1e3,
      C =
        (u = (m || (m = r("AnalyticsCoreData")))
          .max_delay_br_init_not_complete) != null
          ? u
          : 1e3,
      b =
        (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
        ((c = (m || (m = r("AnalyticsCoreData")))
          .defer_size_flush_until_br_init) != null
          ? c
          : !1),
      v = "falco:",
      S = new (r("Queue"))(),
      R = 5e3,
      L = 6e4,
      E = r("uuidv4")(),
      k = "ods_web_batch",
      I = new Map(),
      T = new Set(),
      D = o("FalcoUtils").getTaggedBitmap(38),
      x = [],
      $ = null,
      P = null,
      N = 0,
      M = void 0,
      w = !1,
      A = !1,
      F = !1,
      O = !0,
      B = !1,
      W = !1,
      q = !1,
      U = void 0,
      V = 0,
      H = Date.now() - L,
      G = 1,
      z = C > h ? C : h,
      j = C;
    Be();
    for (var K of (Q = (m || (m = r("AnalyticsCoreData")))
      .stateful_events_list_for_br) != null
      ? Q
      : []) {
      var Q;
      T.add(K);
    }
    function X() {
      return (
        (m || (m = r("AnalyticsCoreData"))).enable_bladerunner &&
        !(_ || (_ = r("ExecutionEnvironment"))).isInWorker &&
        (_ || (_ = r("ExecutionEnvironment"))).canUseDOM
      );
    }
    function Y() {
      return b && !q;
    }
    function J() {
      (clearTimeout(U), (U = void 0));
    }
    function Z() {
      S.start(function (e) {
        return e(Re);
      });
    }
    function ee() {
      ((U = void 0),
        !(W || q) &&
          ((q = !0),
          o("FalcoUtils").bumpODSMetrics(
            "",
            "streaming.non_critical_failure.init_timeout",
            1,
          ),
          Z()));
    }
    function te() {
      (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
        b &&
        (clearTimeout(U), (U = setTimeout(ee, C)));
    }
    function ne() {
      (J(), (q = !0), Z());
    }
    function re(e, t) {
      r("PersistedQueue").setHandler(e, t);
    }
    function oe(e) {
      var t;
      return (t = e.getMetadata()) != null ? t : qe(e.getQueueNameSuffix());
    }
    function ae(e, t) {
      var n = oe(e);
      return (
        n == null &&
          o("FalcoUtils").bumpODSMetrics(
            t.name,
            "event.info.identity_missing_at_upload",
            1,
          ),
        n
      );
    }
    function ie(e, t) {
      o("FalcoUtils").bumpODSMetrics(
        t.item.name,
        "event.info.streaming.batched",
        1,
      );
      var n = t.item.extra.length;
      (N + n > g && (clearTimeout(M), le()), x.push([e, t]), (N += n));
    }
    function le() {
      ((M = void 0), (w = !1));
      var e = x;
      if (
        (ve(
          "event.info.streaming.batch_processing",
          e.map(function (e) {
            return e[1].item;
          }),
        ),
        !W && !Y())
      )
        se(e, "event.non_critical_failure.streaming_init_not_complete");
      else {
        var t = !W;
        (t &&
          ve(
            "event.info.streaming.queued_until_init_complete",
            e.map(function (e) {
              return e[1].item;
            }),
          ),
          S.enqueue(function (n) {
            if (t && n === Re) {
              se(e, "event.non_critical_failure.streaming_init_failed");
              return;
            }
            n.log(
              e.map(function (e) {
                return e[1].item;
              }),
              function (t) {
                if (!t) {
                  se(e, "event.info.banzai_fallback");
                  return;
                }
                ue(e, t, "event.info.streaming.enqueued");
              },
            );
          }));
      }
      ((x = []), (N = 0));
    }
    function se(e, t) {
      var n = function () {
        var e,
          n = r[0],
          a = r[1],
          i = a.item;
        if (
          (o("FalcoUtils").bumpODSMetrics(i.name, t, 1),
          (i.identity = ae(n, i)),
          (e = i.logCritical) != null && e)
        )
          Re.logCritical([i], function (e) {
            return n.markItem(a, e);
          });
        else {
          var l;
          (l = i.logImmediate) != null && l
            ? Re.logImmediately([i], function (e) {
                return n.markItem(a, e);
              })
            : Re.log([i], function (e) {
                return n.markItem(a, e);
              });
        }
      };
      for (var r of e) n();
    }
    function ue(e, t, n) {
      for (var r of e) {
        var a = r[0],
          i = r[1];
        (o("FalcoUtils").bumpODSMetrics(i.item.name, n, 1), a.markItem(i, t));
      }
    }
    function ce() {
      var e;
      return (
        ((e = (m || (m = r("AnalyticsCoreData"))).enable_falco_beacon) != null
          ? e
          : !1) &&
        (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
        !(_ || (_ = r("ExecutionEnvironment"))).isInWorker
      );
    }
    function de(e, t) {
      var n,
        o = e.map(function (e) {
          var t = e[0],
            n = e[1];
          return n.item;
        });
      switch (t.kind) {
        case "rejected":
          (ve("event.non_critical_failure.beacon.rejected", o),
            r("FBLogger")("falco", "beacon_rejected").warn(
              "Falco relay upload rejected with HTTP %s; %s events dropped",
              t.status,
              o.length,
            ));
          break;
        case "invalid":
          (ve("event.non_critical_failure.beacon.invalid", o),
            r("FBLogger")("falco", "beacon_invalid").warn(
              'Falco event "%s" has a malformed app id, device id or identity, or a logged-in identity without claims; dropped',
              (n = o[0]) == null ? void 0 : n.name,
            ));
          break;
        case "unsent":
          for (var a of e) {
            var i = a[0],
              l = a[1];
            i.isActive()
              ? (ve("event.info.beacon.assumed", [l.item]),
                ve("event.uploaded", [l.item]),
                i.markItem(l, !0))
              : (ve("event.info.beacon.unsent_kept", [l.item]),
                i.markItem(l, !1));
          }
          return;
        default:
          (ve("event.info.beacon." + t.kind, o), ve("event.uploaded", o));
      }
      for (var s of e) {
        var u = s[0],
          c = s[1];
        u.markItem(c, !0);
      }
    }
    function me() {
      return (
        P == null &&
          (P = o("FalcoRelayTransport").createFalcoRelayTransport({
            getEvent: function (t) {
              return t.event;
            },
            onSettled: function (t, n) {
              for (var e of t) Se("js.beacon." + n.kind + "." + e.odsSuffix, 1);
            },
            normalDelayMs: h,
            immediateDelayMs: y,
          })),
        P
      );
    }
    function pe() {
      if ($ == null) {
        var e = o("FalcoRelayTransport").createFalcoRelayTransport({
          getEvent: function (t) {
            var e = t[0],
              n = t[1];
            return n.item;
          },
          onSettled: de,
          normalDelayMs: h,
          immediateDelayMs: y,
        });
        (r("PersistedQueue").eventEmitter.addListener("inactive", e.onUnload),
          ($ = e));
      }
      return $;
    }
    function _e(e) {
      var t,
        n = e.identity;
      return (n == null ? void 0 : n.serialized) != null &&
        n.serialized ===
          ((t = o("FalcoUtils").getEarlyBoundIdentity()) == null
            ? void 0
            : t.serialized)
        ? null
        : n;
    }
    function fe(e) {
      return {
        events: e.map(function (e) {
          var t = _e(e);
          return {
            name: e.name,
            extra: e.extra,
            rate: e.policy.r,
            time: e.time / 1e3,
            tag: 0,
            tags: e.tags,
            shouldAddState: e.shouldAddState,
            identity: Ce(t),
            serializedIdentity: ye(t),
            expTags: e.exptTags,
            sessionID: e.sessionId,
            deviceID: e.deviceId,
          };
        }),
      };
    }
    function ge(e) {
      var t,
        n,
        a,
        i,
        l = {
          deviceId: (m || (m = r("AnalyticsCoreData"))).device_id,
          familyDeviceId: null,
          osBuildNumber: null,
          sessionId: e,
          appId: m.app_id,
          appVersion:
            (t = (m || (m = r("AnalyticsCoreData"))).app_version) != null
              ? t
              : null,
          bundleId: null,
          consentState:
            (n = (m || (m = r("AnalyticsCoreData"))).consent_state) != null
              ? n
              : null,
          identity: null,
          serializedIdentity: ye(o("FalcoUtils").getEarlyBoundIdentity()),
          pushPhase: m.push_phase,
        };
      return (
        ((a =
          (i = (m || (m = r("AnalyticsCoreData")))
            .stateful_events_list_for_br) == null
            ? void 0
            : i.length) != null
          ? a
          : 0) > 0 &&
          (l.ambientState = (m || (m = r("AnalyticsCoreData"))).state_for_br),
        (l.identity = Ce(o("FalcoUtils").getEarlyBoundIdentity())),
        Object.freeze(l)
      );
    }
    function he(e) {
      var t = e == null ? void 0 : e.fbIdentity;
      return t !== void 0 && String(t.accountId) === "0";
    }
    function ye(e) {
      return he(e) || e == null ? void 0 : e.serialized;
    }
    function Ce(e) {
      var t,
        n = (t = e == null ? void 0 : e.claims) != null ? t : [],
        r = e == null ? void 0 : e.appScopedIdentity;
      if (r !== void 0)
        return { appScopedIdentity: { uid: r, identifier: r, claims: n } };
      var o = e == null ? void 0 : e.fbIdentity;
      return o !== void 0 && !he(e)
        ? {
            facebookIdentity: {
              actorId: o.actorId,
              accountId: o.accountId,
              claims: n,
            },
          }
        : null;
    }
    function be(e, t) {
      for (var n of e) {
        var o,
          a,
          i =
            ((a = {}),
            (a.e = n.extra),
            (a.r = n.policy.r),
            (a.d =
              (o = n.deviceId) != null
                ? o
                : (m || (m = r("AnalyticsCoreData"))).device_id),
            (a.s = n.sessionId),
            (a.t = n.time),
            (a.a = n.appVersion),
            a);
        n.tags != null && (i.b = n.tags);
        var l = n.identity;
        l && (i.id = l);
        var s = (m || (m = r("AnalyticsCoreData"))).consent_state;
        (s != null && (i.cs = s), r("Banzai").post(v + n.name, i, t));
      }
      ve("event.uploaded", e);
    }
    function ve(e, t) {
      var n = 0;
      for (var r of t)
        r.name !== k && (o("FalcoUtils").bumpODSMetrics(r.name, e, 1), n++);
      return n;
    }
    function Se(e, t) {
      var n =
        "falco.fabric.www." + (m || (m = r("AnalyticsCoreData"))).push_phase;
      (d || (d = o("ODS"))).bumpEntityKey(1344, n, e, t);
    }
    var Re = {
      log: function (t, n) {
        (ve("event.info.banzai.log.upload_processing", t),
          be(t, r("Banzai").BASIC),
          n(!0));
      },
      logImmediately: function (t, n) {
        (ve("event.info.banzai.log_immediately.upload_processing", t),
          be(t, r("Banzai").VITAL),
          n(!0));
      },
      logCritical: function (t, n) {
        (ve("event.info.banzai.log_critical.upload_processing", t),
          be(t, { signal: !0, retry: !0 }),
          n(!0));
      },
    };
    function Le(e) {
      Be();
      var t = Ie(e, "banzai_data_loss", "log"),
        n = Ie(e, "banzai_data_loss", "logImmediately"),
        o = Ie(e, "banzai_data_loss", "logCritical"),
        a = Ie(e, "bladerunner_data_loss", ""),
        i = Ie(e, "bladerunner_data_loss", "logCritical");
      if ((Se("js.br_data_loss.posted." + e, 1), W && O))
        try {
          S.enqueue(function (t) {
            return t.log([a], function (t) {
              if (!t) {
                (Se("js.br.transport_failure." + e, 1),
                  Re.logCritical([i], function (t) {
                    Se("js.br.failure_fallback_success_callback." + e, 1);
                  }));
                return;
              }
              Se("js.br.success_callback." + e, 1);
            });
          });
        } catch (t) {
          (Se("js.br.error_enqueueing." + e, 1),
            Re.logCritical([i], function (t) {
              Se("js.br.enqueuing_fallback_success_callback." + e, 1);
            }));
        }
      else
        (O || Se("js.br.failed." + e, 1),
          W || Se("js.br.init_not_complete." + e, 1),
          Re.logCritical([i], function (t) {
            Se("js.br.init_fallback_success_callback." + e, 1);
          }));
      (be([t], r("Banzai").BASIC),
        be([n], r("Banzai").VITAL),
        be([o], { signal: !0, retry: !0 }),
        Ee(e, ""));
    }
    function Ee(e, t) {
      if (
        !(
          !(_ || (_ = r("ExecutionEnvironment"))).canUseDOM ||
          (_ || (_ = r("ExecutionEnvironment"))).isInWorker
        )
      ) {
        var n = me(),
          a = function (r) {
            return {
              event: babelHelpers.extends(
                {},
                Ie(e, "beacon_data_loss", t + r),
                { identity: o("FalcoUtils").getEarlyBoundIdentity() },
              ),
              odsSuffix: t + r + "." + e,
            };
          };
        (n.log(a("log")),
          n.logImmediately(a("logImmediately")),
          n.logCritical(a("logCritical")));
      }
    }
    function ke() {
      var e = G;
      if (
        (be([Ie(e, "banzai_data_loss", "unload.log")], r("Banzai").BASIC),
        be(
          [Ie(e, "banzai_data_loss", "unload.logImmediately")],
          r("Banzai").VITAL,
        ),
        be([Ie(e, "banzai_data_loss", "unload.logCritical")], {
          signal: !0,
          retry: !0,
        }),
        W && O)
      ) {
        var t = Ie(e, "bladerunner_data_loss", "unload");
        S.enqueue(function (e) {
          return e.log([t], function (e) {
            Se("js.br.unload." + (e ? "success" : "failure"), 1);
          });
        });
      }
      (Ee(e, "unload."), me().onUnload());
    }
    function Ie(e, t, n) {
      return {
        name: t,
        time: (p || (p = r("performanceAbsoluteNow")))(),
        policy: { r: 1 },
        extra: JSON.stringify({
          event_index: e,
          falco_js_connection_id: E,
          logging_mode: n,
          logging_flow_flag: "original_flow",
        }),
        appVersion: (m || (m = r("AnalyticsCoreData"))).app_version,
        sessionId: o("WebSession").getId(),
        appId: m.app_id,
        deviceId: m.device_id,
        identity: o("FalcoUtils").getEarlyBoundIdentity(),
      };
    }
    function Te() {
      H + R < Date.now() && (Le(G), (H = Date.now()), G++);
    }
    function De() {
      window.setTimeout(function () {
        (Te(), G <= 40 && De());
      }, L);
    }
    var xe = 3e5,
      $e = [
        [5e3, "within_5s"],
        [3e4, "within_30s"],
        [6e4, "within_60s"],
        [xe, "within_300s"],
      ];
    function Pe(e) {
      return e.initGeneration === V;
    }
    function Ne(e) {
      !e.sending ||
        e.window != null ||
        !Pe(e) ||
        ((e.window = {
          openTime: (p || (p = r("performanceAbsoluteNow")))(),
          refusals: [],
          foldedCount: 0,
          countedLong: !1,
        }),
        o("FalcoUtils").bumpODSMetrics(
          "",
          "streaming.info.stopped_after_init",
          1,
        ));
    }
    function Me(e, t) {
      var n = e.window;
      if (!(n == null || !Pe(e))) {
        ((e.window = null),
          o("FalcoUtils").bumpODSMetrics(
            "",
            "streaming.info." + t + "_after_stop",
            1,
          ),
          n.countedLong &&
            o("FalcoUtils").bumpODSMetrics(
              "",
              "streaming.info.stopped_300s_closed",
              1,
            ));
        var a = (p || (p = r("performanceAbsoluteNow")))(),
          i = new Map(),
          l = function () {
            var e,
              n,
              r,
              o = s.count,
              l = s.time,
              u =
                (e =
                  (n = $e.find(function (e) {
                    var t = e[0];
                    return a - l < t;
                  })) == null
                    ? void 0
                    : n[1]) != null
                  ? e
                  : "after_300s",
              c = t === "ended" ? "ended" : "restarted." + u;
            i.set(c, ((r = i.get(c)) != null ? r : 0) + o);
          };
        for (var s of [{ time: -1 / 0, count: n.foldedCount }].concat(
          n.refusals,
        ))
          l();
        for (var u of i) {
          var c = u[0],
            d = u[1];
          d > 0 &&
            o("FalcoUtils").bumpODSMetrics(
              "",
              "event.info.streaming.stopped_refusal." + c,
              d,
            );
        }
      }
    }
    function we(e, t) {
      ((e.stopped =
        t ===
        o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Stopped),
        e.stopped ? Ne(e) : Me(e, "restarted"));
    }
    function Ae(e, t) {
      var n = ve(
        "event.non_critical_failure.streaming.ack_failed." +
          (e == null ? "while_started" : "while_stopped"),
        t,
      );
      if (!(e == null || n === 0)) {
        var a = (p || (p = r("performanceAbsoluteNow")))();
        !e.countedLong &&
          a - e.openTime >= xe &&
          ((e.countedLong = !0),
          o("FalcoUtils").bumpODSMetrics("", "streaming.info.stopped_300s", 1));
        var i = Math.floor(a / 1e3),
          l = e.refusals,
          s = l[l.length - 1];
        for (
          s != null && Math.floor(s.time / 1e3) === i
            ? (s.count += n)
            : l.push({ time: a, count: n });
          l.length > 0 && Math.floor(l[0].time / 1e3) <= i - xe / 1e3;
        )
          ((e.foldedCount += l[0].count), l.shift());
      }
    }
    function Fe(e) {
      var t = (function (e) {
        return e === "inflight_amends_timeout"
          ? "timeout"
          : e === "dgw_stream_send_ack_failure"
            ? "send_failed"
            : "other";
      })(e instanceof Error ? e.message : null);
      return "event.non_critical_failure.streaming.ack_rejected." + t;
    }
    function Oe(e, t) {
      ((t.sending = !0),
        t.stopped && Ne(t),
        S.start(function (n) {
          var o = {
            log: function (o, a) {
              ve("event.info.streaming.queue_processing", o);
              var n = JSON.stringify(fe(o));
              if (e)
                if ((m || (m = r("AnalyticsCoreData"))).enable_ack) {
                  var i = t.window;
                  r("promiseDone")(
                    e.amendWithAck(n),
                    function (e) {
                      (e
                        ? (ve("event.streamed.with_ack", o),
                          ve("event.uploaded", o))
                        : (ve(
                            "event.non_critical_failure.streaming.ack_failed",
                            o,
                          ),
                          Ae(i, o)),
                        a(e));
                    },
                    function (e) {
                      (ve(
                        "event.non_critical_failure.streaming.ack_rejected",
                        o,
                      ),
                        ve(Fe(e), o),
                        a(!1));
                    },
                  );
                } else
                  (e.amendWithoutAck(n),
                    ve("event.streamed.without_ack", o),
                    ve("event.uploaded", o));
              else
                (ve(
                  "event.non_critical_error.streaming.stream_not_available",
                  o,
                ),
                  a(!1));
            },
            logImmediately: function (t, n) {
              o.log(t, n);
            },
            logCritical: function (t, n) {
              o.log(t, n);
            },
          };
          n(o);
        }));
    }
    function Be() {
      A ||
        ((W = !1),
        X() &&
          (f.onReady(function (e) {
            if (!e) {
              ((O = !1), (B = !0), ne());
              return;
            }
            var t = e,
              n,
              a = !1,
              i = !1,
              l = V,
              s = { initGeneration: l, sending: !1, stopped: !1, window: null },
              u = function () {
                !a ||
                  !i ||
                  W ||
                  l !== V ||
                  (J(),
                  o("FalcoUtils").bumpODSMetrics(
                    "",
                    "streaming.info.init_accepted",
                    1,
                  ),
                  Oe(n, s),
                  (W = !0),
                  (q = !1),
                  (z = h),
                  (j = y));
              },
              c = {
                onTermination: function (t) {
                  (Me(s, "ended"),
                    t.message === "Stream closed"
                      ? (J(), S.stop(!0), (W = !1), (A = !1))
                      : (o("FalcoUtils").bumpODSMetrics(
                          "",
                          "streaming.non_critical_failure.rejected",
                          1,
                        ),
                        (O = !1),
                        ne()));
                },
                onFlowStatus: function (t) {
                  (we(s, t),
                    b &&
                      (t ===
                        o("RequestStreamCommonRequestStreamCommonTypes")
                          .FlowStatus.Accepted ||
                        t ===
                          o("RequestStreamCommonRequestStreamCommonTypes")
                            .FlowStatus.Started) &&
                      ((i = !0), u()));
                },
              };
            r("promiseDone")(
              t
                .requestStream(
                  { method: "Falco" },
                  JSON.stringify(ge(o("WebSession").getId())),
                  c,
                  { requestId: "" },
                )
                .then(function (e) {
                  if (((n = e), b)) {
                    ((a = !0), u());
                    return;
                  }
                  (J(), Oe(n, s), (W = !0), (q = !1), (z = h), (j = y));
                })
                .catch(function (e) {
                  (o("FalcoUtils").bumpODSMetrics(
                    "",
                    "streaming.non_critical_failure.failed",
                    1,
                  ),
                    S.stop(!0),
                    (A = !1),
                    (O = !1),
                    ne());
                }),
            );
          }),
          (A = !0),
          V++,
          te()));
    }
    function We(e) {
      var t,
        n = e.name;
      if (!X() || !O) return !1;
      if (
        T.has(n) ||
        (e.policy.s !== 1 &&
          (t = (m || (m = r("AnalyticsCoreData"))).br_stateful_migration_on) !=
            null &&
          t)
      ) {
        var a;
        return (
          (e.shouldAddState = !0),
          (e.tags = o("FalcoUtils").xorBitmap(
            (a = e.tags) != null ? a : [0, 0],
            D,
          )),
          !0
        );
      }
      if (e.policy.s === 1) {
        var i;
        return (
          (e.tags = o("FalcoUtils").xorBitmap(
            (i = e.tags) != null ? i : [0, 0],
            D,
          )),
          !0
        );
      }
      return !1;
    }
    function qe(e) {
      if (e === "" || o("FalcoUtils").isHashedIdentityString(e)) return null;
      if (I.has(e)) return I.get(e);
      var t = { claims: [] },
        n = e.split("^#");
      if (n.length >= 4) {
        var r = n[0],
          a = n[1],
          i = n[2],
          l = babelHelpers.arrayLikeToArray(n).slice(3),
          s = l.filter(function (e) {
            return e !== "";
          });
        (i !== ""
          ? (t = { appScopedIdentity: i, claims: s })
          : r !== "" &&
            (t = { fbIdentity: { accountId: r, actorId: a }, claims: s }),
          I.set(e, t));
      }
      return t;
    }
    function Ue() {
      if (F) return;
      ((F = !0),
        re("falco_queue_log", function (t) {
          for (
            var n, r = t.getQueueNameSuffix(), a = oe(t);
            (n = t.dequeueItem());
          )
            (function (n) {
              We(n.item)
                ? (o("FalcoUtils").bumpODSMetrics(
                    n.item.name,
                    "event.info.upload_method.streaming.log",
                    1,
                  ),
                  Be(),
                  M == null && (M = setTimeout(le, z)),
                  a && !e(r) && (n.item.identity = a),
                  ie(t, n))
                : ce()
                  ? (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.beacon.log",
                      1,
                    ),
                    (n.item.identity = ae(t, n.item)),
                    pe().log([t, n]))
                  : ((n.item.identity = ae(t, n.item)),
                    Re.log([n.item], function (e) {
                      return t.markItem(n, e);
                    }));
            })(n);
        }),
        re("falco_queue_immediately", function (t) {
          for (
            var n, a = t.getQueueNameSuffix(), i = oe(t);
            (n = t.dequeueItem());
          )
            (function (n) {
              We(n.item)
                ? (o("FalcoUtils").bumpODSMetrics(
                    n.item.name,
                    "event.info.upload_method.streaming.log_immediately",
                    1,
                  ),
                  Be(),
                  (M == null || !w) &&
                    (clearTimeout(M), (M = setTimeout(le, j)), (w = !0)),
                  (n.item.logImmediate = !0),
                  i && !e(a) && (n.item.identity = i),
                  ie(t, n),
                  r("PersistedQueue").isPersistenceAllowed() ||
                    (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.streaming_no_persistence.log_immediately",
                      1,
                    ),
                    le()))
                : ce()
                  ? (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.beacon.log_immediately",
                      1,
                    ),
                    (n.item.identity = ae(t, n.item)),
                    pe().logImmediately([t, n]))
                  : (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.banzai.log_immediately",
                      1,
                    ),
                    (n.item.identity = ae(t, n.item)),
                    Re.logImmediately([n.item], function (e) {
                      return t.markItem(n, e);
                    }));
            })(n);
        }),
        re("falco_queue_critical", function (t) {
          for (
            var n, r = t.getQueueNameSuffix(), a = oe(t);
            (n = t.dequeueItem());
          )
            (function (n) {
              var i = n.item;
              if (We(i))
                if (
                  (o("FalcoUtils").bumpODSMetrics(
                    n.item.name,
                    "event.info.upload_method.streaming.log_critical",
                    1,
                  ),
                  Be(),
                  (i.logCritical = !0),
                  a && !e(r) && (i.identity = a),
                  !W && !Y())
                )
                  se(
                    [[t, n]],
                    "event.non_critical_failure.streaming_init_not_complete.log_critical",
                  );
                else {
                  var l = !W;
                  (l &&
                    o("FalcoUtils").bumpODSMetrics(
                      i.name,
                      "event.info.streaming.queued_until_init_complete.log_critical",
                      1,
                    ),
                    S.enqueue(function (e) {
                      if (l && e === Re) {
                        se(
                          [[t, n]],
                          "event.non_critical_failure.streaming_init_failed.log_critical",
                        );
                        return;
                      }
                      e.logCritical([i], function (e) {
                        if (!e) {
                          se(
                            [[t, n]],
                            "event.info.banzai_fallback.log_critical",
                          );
                          return;
                        }
                        ue([[t, n]], e, "event.uploaded");
                      });
                    }));
                }
              else
                ce()
                  ? (o("FalcoUtils").bumpODSMetrics(
                      i.name,
                      "event.info.upload_method.beacon.log_critical",
                      1,
                    ),
                    (i.identity = ae(t, i)),
                    pe().logCritical([t, n]))
                  : ((i.identity = ae(t, i)),
                    o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.banzai.log_critical",
                      1,
                    ),
                    Re.logCritical([i], function (e) {
                      return t.markItem(n, e);
                    }));
            })(n);
        }),
        (m || (m = r("AnalyticsCoreData"))).enable_dataloss_timer &&
          (Be(),
          Te(),
          De(),
          (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
            !(_ || (_ = r("ExecutionEnvironment"))).isInWorker &&
            window.addEventListener("pagehide", ke, { once: !0 })));
      function e(e) {
        try {
          var t = o("FalcoUtils").identityToString(
            o("FalcoUtils").getEarlyBoundIdentity(),
          );
          return e === t;
        } catch (e) {
          return (
            (d || (d = o("ODS"))).bumpEntityKey(
              1344,
              "js.br.identity.check",
              "exception.when.comparing.with.current.user.identity",
              1,
            ),
            !0
          );
        }
      }
    }
    l.attach = Ue;
  },
  98,
);
