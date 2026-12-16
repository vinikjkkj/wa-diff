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
    "justknobx",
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
      x = 3,
      $ = [],
      P = null,
      N = null,
      M = 0,
      w = void 0,
      A = !1,
      F = !1,
      O = !1,
      B = !0,
      W = !1,
      q = !1,
      U = !1,
      V = void 0,
      H = 0,
      G = 0,
      z = Date.now() - L,
      j = 1,
      K = C > h ? C : h,
      Q = C;
    qe();
    for (var X of (Y = (m || (m = r("AnalyticsCoreData")))
      .stateful_events_list_for_br) != null
      ? Y
      : []) {
      var Y;
      T.add(X);
    }
    function J() {
      return (
        (m || (m = r("AnalyticsCoreData"))).enable_bladerunner &&
        !(_ || (_ = r("ExecutionEnvironment"))).isInWorker &&
        (_ || (_ = r("ExecutionEnvironment"))).canUseDOM
      );
    }
    function Z() {
      return b && !U;
    }
    function ee() {
      (clearTimeout(V), (V = void 0));
    }
    function te() {
      S.start(function (e) {
        return e(Ee);
      });
    }
    function ne() {
      ((V = void 0),
        !(q || U) &&
          ((U = !0),
          o("FalcoUtils").bumpODSMetrics(
            "",
            "streaming.non_critical_failure.init_timeout",
            1,
          ),
          te()));
    }
    function re() {
      (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
        b &&
        (clearTimeout(V), (V = setTimeout(ne, C)));
    }
    function oe() {
      (ee(), (U = !0), te());
    }
    function ae(e, t) {
      r("PersistedQueue").setHandler(e, t);
    }
    function ie(e) {
      var t;
      return (t = e.getMetadata()) != null ? t : Ve(e.getQueueNameSuffix());
    }
    function le(e, t) {
      var n = ie(e);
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
    function se(e, t) {
      o("FalcoUtils").bumpODSMetrics(
        t.item.name,
        "event.info.streaming.batched",
        1,
      );
      var n = t.item.extra.length;
      (M + n > g && (clearTimeout(w), ue()), $.push([e, t]), (M += n));
    }
    function ue() {
      if (((w = void 0), (A = !1), $.length !== 0)) {
        qe();
        var e = $;
        if (
          (Re(
            "event.info.streaming.batch_processing",
            e.map(function (e) {
              return e[1].item;
            }),
          ),
          !q && !Z())
        )
          ce(e, "event.non_critical_failure.streaming_init_not_complete");
        else {
          var t = !q;
          (t &&
            Re(
              "event.info.streaming.queued_until_init_complete",
              e.map(function (e) {
                return e[1].item;
              }),
            ),
            S.enqueue(function (n) {
              if (n === Ee) {
                ce(
                  e,
                  t
                    ? "event.non_critical_failure.streaming_init_failed"
                    : "event.non_critical_failure.streaming_failed_after_init",
                );
                return;
              }
              n.log(
                e.map(function (e) {
                  return e[1].item;
                }),
                function (t) {
                  if (!t) {
                    ce(e, "event.info.banzai_fallback");
                    return;
                  }
                  de(e, t, "event.info.streaming.enqueued");
                },
              );
            }));
        }
        (($ = []), (M = 0));
      }
    }
    function ce(e, t) {
      var n = function () {
        var e,
          n = r[0],
          a = r[1],
          i = a.item;
        if (
          (o("FalcoUtils").bumpODSMetrics(i.name, t, 1),
          (i.identity = le(n, i)),
          (e = i.logCritical) != null && e)
        )
          Ee.logCritical([i], function (e) {
            return n.markItem(a, e);
          });
        else {
          var l;
          (l = i.logImmediate) != null && l
            ? Ee.logImmediately([i], function (e) {
                return n.markItem(a, e);
              })
            : Ee.log([i], function (e) {
                return n.markItem(a, e);
              });
        }
      };
      for (var r of e) n();
    }
    function de(e, t, n) {
      for (var r of e) {
        var a = r[0],
          i = r[1];
        (o("FalcoUtils").bumpODSMetrics(i.item.name, n, 1), a.markItem(i, t));
      }
    }
    function me() {
      var e;
      return (
        ((e = (m || (m = r("AnalyticsCoreData"))).enable_falco_beacon) != null
          ? e
          : !1) &&
        (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
        !(_ || (_ = r("ExecutionEnvironment"))).isInWorker
      );
    }
    function pe(e, t) {
      var n,
        o = e.map(function (e) {
          var t = e[0],
            n = e[1];
          return n.item;
        });
      switch (t.kind) {
        case "rejected":
          (Re("event.non_critical_failure.beacon.rejected", o),
            r("FBLogger")("falco", "beacon_rejected").warn(
              "Falco relay upload rejected with HTTP %s; %s events dropped",
              t.status,
              o.length,
            ));
          break;
        case "invalid":
          (Re("event.non_critical_failure.beacon.invalid", o),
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
              ? (Re("event.info.beacon.assumed", [l.item]),
                Re("event.uploaded", [l.item]),
                i.markItem(l, !0))
              : (Re("event.info.beacon.unsent_kept", [l.item]),
                i.markItem(l, !1));
          }
          return;
        default:
          (Re("event.info.beacon." + t.kind, o), Re("event.uploaded", o));
      }
      for (var s of e) {
        var u = s[0],
          c = s[1];
        u.markItem(c, !0);
      }
    }
    function _e() {
      return (
        N == null &&
          (N = o("FalcoRelayTransport").createFalcoRelayTransport({
            getEvent: function (t) {
              return t.event;
            },
            onSettled: function (t, n) {
              for (var e of t) Le("js.beacon." + n.kind + "." + e.odsSuffix, 1);
            },
            normalDelayMs: h,
            immediateDelayMs: y,
          })),
        N
      );
    }
    function fe() {
      if (P == null) {
        var e = o("FalcoRelayTransport").createFalcoRelayTransport({
          getEvent: function (t) {
            var e = t[0],
              n = t[1];
            return n.item;
          },
          onSettled: pe,
          normalDelayMs: h,
          immediateDelayMs: y,
        });
        (r("PersistedQueue").eventEmitter.addListener("inactive", e.onUnload),
          (P = e));
      }
      return P;
    }
    function ge(e) {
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
    function he(e) {
      return {
        events: e.map(function (e) {
          var t = ge(e);
          return {
            name: e.name,
            extra: e.extra,
            rate: e.policy.r,
            time: e.time / 1e3,
            tag: 0,
            tags: e.tags,
            shouldAddState: e.shouldAddState,
            identity: ve(t),
            serializedIdentity: be(t),
            expTags: e.exptTags,
            sessionID: e.sessionId,
            deviceID: e.deviceId,
          };
        }),
      };
    }
    function ye(e) {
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
          serializedIdentity: be(o("FalcoUtils").getEarlyBoundIdentity()),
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
        (l.identity = ve(o("FalcoUtils").getEarlyBoundIdentity())),
        Object.freeze(l)
      );
    }
    function Ce(e) {
      var t = e == null ? void 0 : e.fbIdentity;
      return t !== void 0 && String(t.accountId) === "0";
    }
    function be(e) {
      return Ce(e) || e == null ? void 0 : e.serialized;
    }
    function ve(e) {
      var t,
        n = (t = e == null ? void 0 : e.claims) != null ? t : [],
        r = e == null ? void 0 : e.appScopedIdentity;
      if (r !== void 0)
        return { appScopedIdentity: { uid: r, identifier: r, claims: n } };
      var o = e == null ? void 0 : e.fbIdentity;
      return o !== void 0 && !Ce(e)
        ? {
            facebookIdentity: {
              actorId: o.actorId,
              accountId: o.accountId,
              claims: n,
            },
          }
        : null;
    }
    function Se(e, t) {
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
      Re("event.uploaded", e);
    }
    function Re(e, t) {
      var n = 0;
      for (var r of t)
        r.name !== k && (o("FalcoUtils").bumpODSMetrics(r.name, e, 1), n++);
      return n;
    }
    function Le(e, t) {
      var n =
        "falco.fabric.www." + (m || (m = r("AnalyticsCoreData"))).push_phase;
      (d || (d = o("ODS"))).bumpEntityKey(1344, n, e, t);
    }
    var Ee = {
      log: function (t, n) {
        (Re("event.info.banzai.log.upload_processing", t),
          Se(t, r("Banzai").BASIC),
          n(!0));
      },
      logImmediately: function (t, n) {
        (Re("event.info.banzai.log_immediately.upload_processing", t),
          Se(t, r("Banzai").VITAL),
          n(!0));
      },
      logCritical: function (t, n) {
        (Re("event.info.banzai.log_critical.upload_processing", t),
          Se(t, { signal: !0, retry: !0 }),
          n(!0));
      },
    };
    function ke(e) {
      qe();
      var t = De(e, "banzai_data_loss", "log"),
        n = De(e, "banzai_data_loss", "logImmediately"),
        o = De(e, "banzai_data_loss", "logCritical"),
        a = De(e, "bladerunner_data_loss", ""),
        i = De(e, "bladerunner_data_loss", "logCritical");
      if ((Le("js.br_data_loss.posted." + e, 1), q && B))
        try {
          S.enqueue(function (t) {
            return t.log([a], function (t) {
              if (!t) {
                (Le("js.br.transport_failure." + e, 1),
                  Ee.logCritical([i], function (t) {
                    Le("js.br.failure_fallback_success_callback." + e, 1);
                  }));
                return;
              }
              Le("js.br.success_callback." + e, 1);
            });
          });
        } catch (t) {
          (Le("js.br.error_enqueueing." + e, 1),
            Ee.logCritical([i], function (t) {
              Le("js.br.enqueuing_fallback_success_callback." + e, 1);
            }));
        }
      else
        (B || Le("js.br.failed." + e, 1),
          q || Le("js.br.init_not_complete." + e, 1),
          Ee.logCritical([i], function (t) {
            Le("js.br.init_fallback_success_callback." + e, 1);
          }));
      (Se([t], r("Banzai").BASIC),
        Se([n], r("Banzai").VITAL),
        Se([o], { signal: !0, retry: !0 }),
        Ie(e, ""));
    }
    function Ie(e, t) {
      if (
        !(
          !(_ || (_ = r("ExecutionEnvironment"))).canUseDOM ||
          (_ || (_ = r("ExecutionEnvironment"))).isInWorker
        )
      ) {
        var n = _e(),
          a = function (r) {
            return {
              event: babelHelpers.extends(
                {},
                De(e, "beacon_data_loss", t + r),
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
    function Te() {
      var e = j;
      if (
        (Se([De(e, "banzai_data_loss", "unload.log")], r("Banzai").BASIC),
        Se(
          [De(e, "banzai_data_loss", "unload.logImmediately")],
          r("Banzai").VITAL,
        ),
        Se([De(e, "banzai_data_loss", "unload.logCritical")], {
          signal: !0,
          retry: !0,
        }),
        q && B)
      ) {
        var t = De(e, "bladerunner_data_loss", "unload");
        S.enqueue(function (e) {
          return e.log([t], function (e) {
            Le("js.br.unload." + (e ? "success" : "failure"), 1);
          });
        });
      }
      (Ie(e, "unload."), _e().onUnload());
    }
    function De(e, t, n) {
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
    function xe() {
      z + R < Date.now() && (ke(j), (z = Date.now()), j++);
    }
    function $e() {
      window.setTimeout(function () {
        (xe(), j <= 40 && $e());
      }, L);
    }
    var Pe = 3e5,
      Ne = [
        [5e3, "within_5s"],
        [3e4, "within_30s"],
        [6e4, "within_60s"],
        [Pe, "within_300s"],
      ];
    function Me(e) {
      return e.initGeneration === H;
    }
    function we(e) {
      e.ended ||
        !e.sending ||
        e.window != null ||
        !Me(e) ||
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
    function Ae(e, t) {
      var n = e.window;
      if (!(n == null || !Me(e))) {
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
                  (n = Ne.find(function (e) {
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
    function Fe(e, t) {
      ((e.stopped =
        t ===
        o("RequestStreamCommonRequestStreamCommonTypes").FlowStatus.Stopped),
        e.stopped ? we(e) : Ae(e, "restarted"));
    }
    function Oe(e, t) {
      var n = Re(
        "event.non_critical_failure.streaming.ack_failed." +
          (e == null ? "while_started" : "while_stopped"),
        t,
      );
      if (!(e == null || n === 0)) {
        var a = (p || (p = r("performanceAbsoluteNow")))();
        !e.countedLong &&
          a - e.openTime >= Pe &&
          ((e.countedLong = !0),
          o("FalcoUtils").bumpODSMetrics("", "streaming.info.stopped_300s", 1));
        var i = Math.floor(a / 1e3),
          l = e.refusals,
          s = l[l.length - 1];
        for (
          s != null && Math.floor(s.time / 1e3) === i
            ? (s.count += n)
            : l.push({ time: a, count: n });
          l.length > 0 && Math.floor(l[0].time / 1e3) <= i - Pe / 1e3;
        )
          ((e.foldedCount += l[0].count), l.shift());
      }
    }
    function Be(e) {
      var t = (function (e) {
        return e === "inflight_amends_timeout"
          ? "timeout"
          : e === "dgw_stream_send_ack_failure"
            ? "send_failed"
            : "other";
      })(e instanceof Error ? e.message : null);
      return "event.non_critical_failure.streaming.ack_rejected." + t;
    }
    function We(e, t) {
      ((t.sending = !0),
        t.stopped && we(t),
        S.start(function (n) {
          var o = {
            log: function (o, a) {
              Re("event.info.streaming.queue_processing", o);
              var n = JSON.stringify(he(o));
              if (e)
                if ((m || (m = r("AnalyticsCoreData"))).enable_ack) {
                  var i = t.window;
                  r("promiseDone")(
                    e.amendWithAck(n),
                    function (e) {
                      (e
                        ? ((G = 0),
                          Re("event.streamed.with_ack", o),
                          Re("event.uploaded", o))
                        : (Re(
                            "event.non_critical_failure.streaming.ack_failed",
                            o,
                          ),
                          Oe(i, o)),
                        a(e));
                    },
                    function (e) {
                      (Re(
                        "event.non_critical_failure.streaming.ack_rejected",
                        o,
                      ),
                        Re(Be(e), o),
                        a(!1));
                    },
                  );
                } else
                  (e.amendWithoutAck(n),
                    Re("event.streamed.without_ack", o),
                    Re("event.uploaded", o));
              else
                (Re(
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
    function qe() {
      F ||
        !B ||
        ((q = !1),
        J() &&
          ((U = !1),
          f.onReady(function (e) {
            if (!e) {
              ((B = !1), (W = !0), oe());
              return;
            }
            var t = e,
              n,
              a = !1,
              i = !1,
              l = H,
              s = {
                initGeneration: l,
                ended: !1,
                sending: !1,
                stopped: !1,
                window: null,
              },
              u = function () {
                !a ||
                  !i ||
                  s.ended ||
                  q ||
                  l !== H ||
                  (ee(),
                  o("FalcoUtils").bumpODSMetrics(
                    "",
                    "streaming.info.init_accepted",
                    1,
                  ),
                  We(n, s),
                  (q = !0),
                  (U = !1),
                  (K = h),
                  (Q = y));
              },
              c = {
                onTermination: function (t) {
                  var e = s.ended;
                  if (
                    ((s.ended = !0),
                    Ae(s, "ended"),
                    !(e || l !== H) &&
                      (o("FalcoUtils").bumpODSMetrics(
                        "",
                        "streaming.non_critical_failure.ended",
                        1,
                      ),
                      !!B))
                  ) {
                    var n = r("justknobx")._("194"),
                      a = n ? i && G < x : t.message === "Stream closed";
                    if (a) {
                      (G++,
                        H++,
                        ee(),
                        S.stop(!0),
                        (q = !1),
                        (F = !1),
                        n && S.getLength() > 0 && qe());
                      return;
                    }
                    (o("FalcoUtils").bumpODSMetrics(
                      "",
                      "streaming.non_critical_failure.rejected",
                      1,
                    ),
                      (B = !1),
                      oe());
                  }
                },
                onFlowStatus: function (t) {
                  (Fe(s, t),
                    (t ===
                      o("RequestStreamCommonRequestStreamCommonTypes")
                        .FlowStatus.Accepted ||
                      t ===
                        o("RequestStreamCommonRequestStreamCommonTypes")
                          .FlowStatus.Started) &&
                      ((i = !0), b && u()));
                },
              };
            r("promiseDone")(
              t
                .requestStream(
                  { method: "Falco" },
                  JSON.stringify(ye(o("WebSession").getId())),
                  c,
                  { requestId: "" },
                )
                .then(function (e) {
                  if (((n = e), b)) {
                    ((a = !0), u());
                    return;
                  }
                  s.ended ||
                    l !== H ||
                    (ee(), We(n, s), (q = !0), (U = !1), (K = h), (Q = y));
                })
                .catch(function (e) {
                  l === H &&
                    (o("FalcoUtils").bumpODSMetrics(
                      "",
                      "streaming.non_critical_failure.failed",
                      1,
                    ),
                    S.stop(!0),
                    (F = !1),
                    (B = !1),
                    oe());
                }),
            );
          }),
          (F = !0),
          H++,
          re()));
    }
    function Ue(e) {
      var t,
        n = e.name;
      if (!J() || !B) return !1;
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
    function Ve(e) {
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
    function He() {
      if (O) return;
      ((O = !0),
        ae("falco_queue_log", function (t) {
          for (
            var n, r = t.getQueueNameSuffix(), a = ie(t);
            (n = t.dequeueItem());
          )
            (function (n) {
              Ue(n.item)
                ? (o("FalcoUtils").bumpODSMetrics(
                    n.item.name,
                    "event.info.upload_method.streaming.log",
                    1,
                  ),
                  qe(),
                  w == null && (w = setTimeout(ue, K)),
                  a && !e(r) && (n.item.identity = a),
                  se(t, n))
                : me()
                  ? (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.beacon.log",
                      1,
                    ),
                    (n.item.identity = le(t, n.item)),
                    fe().log([t, n]))
                  : ((n.item.identity = le(t, n.item)),
                    Ee.log([n.item], function (e) {
                      return t.markItem(n, e);
                    }));
            })(n);
        }),
        ae("falco_queue_immediately", function (t) {
          for (
            var n, a = t.getQueueNameSuffix(), i = ie(t);
            (n = t.dequeueItem());
          )
            (function (n) {
              Ue(n.item)
                ? (o("FalcoUtils").bumpODSMetrics(
                    n.item.name,
                    "event.info.upload_method.streaming.log_immediately",
                    1,
                  ),
                  qe(),
                  (w == null || !A) &&
                    (clearTimeout(w), (w = setTimeout(ue, Q)), (A = !0)),
                  (n.item.logImmediate = !0),
                  i && !e(a) && (n.item.identity = i),
                  se(t, n),
                  r("PersistedQueue").isPersistenceAllowed() ||
                    (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.streaming_no_persistence.log_immediately",
                      1,
                    ),
                    ue()))
                : me()
                  ? (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.beacon.log_immediately",
                      1,
                    ),
                    (n.item.identity = le(t, n.item)),
                    fe().logImmediately([t, n]))
                  : (o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.banzai.log_immediately",
                      1,
                    ),
                    (n.item.identity = le(t, n.item)),
                    Ee.logImmediately([n.item], function (e) {
                      return t.markItem(n, e);
                    }));
            })(n);
        }),
        ae("falco_queue_critical", function (t) {
          for (
            var n, r = t.getQueueNameSuffix(), a = ie(t);
            (n = t.dequeueItem());
          )
            (function (n) {
              var i = n.item;
              if (Ue(i))
                if (
                  (o("FalcoUtils").bumpODSMetrics(
                    n.item.name,
                    "event.info.upload_method.streaming.log_critical",
                    1,
                  ),
                  qe(),
                  (i.logCritical = !0),
                  a && !e(r) && (i.identity = a),
                  !q && !Z())
                )
                  ce(
                    [[t, n]],
                    "event.non_critical_failure.streaming_init_not_complete.log_critical",
                  );
                else {
                  var l = !q;
                  (l &&
                    o("FalcoUtils").bumpODSMetrics(
                      i.name,
                      "event.info.streaming.queued_until_init_complete.log_critical",
                      1,
                    ),
                    S.enqueue(function (e) {
                      if (e === Ee) {
                        ce(
                          [[t, n]],
                          l
                            ? "event.non_critical_failure.streaming_init_failed.log_critical"
                            : "event.non_critical_failure.streaming_failed_after_init.log_critical",
                        );
                        return;
                      }
                      e.logCritical([i], function (e) {
                        if (!e) {
                          ce(
                            [[t, n]],
                            "event.info.banzai_fallback.log_critical",
                          );
                          return;
                        }
                        de([[t, n]], e, "event.uploaded");
                      });
                    }));
                }
              else
                me()
                  ? (o("FalcoUtils").bumpODSMetrics(
                      i.name,
                      "event.info.upload_method.beacon.log_critical",
                      1,
                    ),
                    (i.identity = le(t, i)),
                    fe().logCritical([t, n]))
                  : ((i.identity = le(t, i)),
                    o("FalcoUtils").bumpODSMetrics(
                      n.item.name,
                      "event.info.upload_method.banzai.log_critical",
                      1,
                    ),
                    Ee.logCritical([i], function (e) {
                      return t.markItem(n, e);
                    }));
            })(n);
        }),
        (m || (m = r("AnalyticsCoreData"))).enable_dataloss_timer &&
          (qe(),
          xe(),
          $e(),
          (_ || (_ = r("ExecutionEnvironment"))).canUseDOM &&
            !(_ || (_ = r("ExecutionEnvironment"))).isInWorker &&
            window.addEventListener("pagehide", Te, { once: !0 })));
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
    l.attach = He;
  },
  98,
);
