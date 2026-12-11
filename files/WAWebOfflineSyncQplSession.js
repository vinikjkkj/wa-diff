__d(
  "WAWebOfflineSyncQplSession",
  [
    "$InternalEnum",
    "QPLFlow",
    "WAWebABProps",
    "WAWebMessageReceiveFlow",
    "WAWebQplEmployeeSampling",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebWamPlatform",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("qpl")._(891431279, "3267"),
      u = 6e4,
      c = 10,
      d = (e = n("$InternalEnum"))({
        FromOpenTab: "resume_from_open_tab",
        FromRestart: "resume_from_restart",
      }),
      m = e({ Guest: "guest", WhatsApp: "whatsapp" }),
      p = e({
        OfflineIbReceived: "offline_ib_received",
        OfflinePreviewReceived: "offlinePreviewReceived",
        PassiveTasksEnd: "passive_tasks_end",
        PassiveTasksStart: "passive_tasks_start",
        ProcessComplete: "processComplete",
        QueueDrainEnd: "queue_drain_end",
        QueueDrainStart: "queue_drain_start",
        ReadyWaitEnd: "offline_ready_wait_end",
        ReadyWaitStart: "offline_ready_wait_start",
        SuccessReceived: "success_received",
      }),
      _ = e({ SocketClosed: "socket_closed", Superseded: "superseded" }),
      f = "socket_close_reason";
    function g() {
      return o("WAWebRuntimeEnvironmentUtils").isServiceWorker()
        ? "service_worker"
        : o("WAWebRuntimeEnvironmentUtils").isWorker()
          ? "worker"
          : "main";
    }
    function h() {
      return o("WAWebRuntimeEnvironmentUtils").isWorker()
        ? null
        : o("WAWebWamPlatform").getWamPlatform().toLowerCase();
    }
    var y = (function () {
        function e() {
          ((this.$1 = 0),
            (this.$2 = null),
            (this.$3 = null),
            (this.$4 = 0),
            (this.$5 = null),
            (this.$6 = null),
            (this.$7 = 0),
            (this.$8 = 0),
            (this.$9 = null),
            (this.$10 = null),
            (this.$11 = null),
            (this.$12 = !1),
            (this.$13 = 0));
        }
        var t = e.prototype;
        return (
          (t.setCommsInWorkerExpoKey = function (t) {
            this.$2 = t;
          }),
          (t.getFlowId = function () {
            return this.$4;
          }),
          (t.begin = function (t) {
            var e, n, r, a;
            (this.$14(_.Superseded),
              this.$4++,
              (this.$1 = 0),
              (this.$5 = (e = t.getIsBlockingResume) != null ? e : null),
              (this.$6 = t.mode),
              (this.$7 = 0),
              (this.$8 = 0),
              (this.$9 = null),
              (this.$12 = !1),
              (this.$13 = globalThis.performance.now()),
              o("WAWebMessageReceiveFlow").resetOfflineResumeReceiveTotals());
            var i = {
                comms_in_worker: o("WAWebABProps").getABPropConfigValue(
                  "waweb_comms_in_backend_worker",
                ),
              },
              l = {
                pq_admit_order_drain_wait_count: 0,
                pq_admit_order_drain_wait_ms: 0,
              };
            (t.mode === d.FromRestart &&
              this.$11 != null &&
              this.$10 != null &&
              ((l.pq_reg_wait_ms = this.$11), (i.pq_reg_timed_out = this.$10)),
              o("WAWebQplEmployeeSampling").sampleEveryEmployeeInstance(s),
              (this.$3 = o("QPLFlow").startQPLFlow(s, {
                annotations: {
                  bool: i,
                  int: l,
                  string: {
                    comms_in_worker_expo_key:
                      (n = this.$2) != null ? n : void 0,
                    entry_point: t.entryPoint.valueOf(),
                    guest_experience_type:
                      (r = t.guestExperienceType) != null ? r : void 0,
                    offline_resume_mode: t.mode.valueOf(),
                    offline_session_id: t.sessionId,
                    realm: g(),
                    webc_web_platform: (a = h()) != null ? a : void 0,
                  },
                },
                timeoutInMs: u,
              })));
          }),
          (t.mark = function (t, n) {
            var e;
            (e = this.$3) == null || e.addPoint(t.valueOf(), n);
          }),
          (t.addPoint = function (t) {
            var e;
            (e = this.$3) == null || e.addPoint(t);
          }),
          (t.markBatchRequest = function () {
            return (this.$1++, this.$15("batch_request", this.$1), this.$1);
          }),
          (t.markBatchSent = function (t) {
            this.$15("batch_sent", t);
          }),
          (t.markBatchArrived = function (t) {
            this.$15("batch_arrived", t);
          }),
          (t.markBatchAbandoned = function (t) {
            this.$15("batch_abandoned", t);
          }),
          (t.markReadyWaitStart = function () {
            return this.$12
              ? !1
              : ((this.$12 = !0), this.mark(p.ReadyWaitStart), !0);
          }),
          (t.markReadyWaitEnd = function () {
            this.mark(p.ReadyWaitEnd);
          }),
          (t.markSocketClosed = function (t) {
            var e;
            this.$14(_.SocketClosed, { string: ((e = {}), (e[f] = t), e) });
          }),
          (t.resetRegistration_TESTONLY = function () {
            ((this.$11 = null), (this.$10 = null));
          }),
          (t.recordInboundQueueRegistration = function (t, n) {
            var e = Math.round(t);
            ((this.$11 = e),
              (this.$10 = n),
              this.$3 != null &&
                this.$6 === d.FromRestart &&
                this.$3.addAnnotations({
                  bool: { pq_reg_timed_out: n },
                  int: { pq_reg_wait_ms: e },
                }));
          }),
          (t.recordInboundAdmitOrderDrainWait = function (t, n) {
            var e;
            (n != null && n !== this.$4) ||
              (this.$7++,
              (this.$8 += t),
              (e = this.$3) == null ||
                e.addAnnotations({
                  int: {
                    pq_admit_order_drain_wait_count: this.$7,
                    pq_admit_order_drain_wait_ms: Math.round(this.$8),
                  },
                }));
          }),
          (t.recordInboundDrainIdleWait = function (t, n) {
            var e, r;
            (n != null && n !== this.$4) ||
              ((this.$9 = ((e = this.$9) != null ? e : 0) + t),
              (r = this.$3) == null ||
                r.addAnnotations({
                  int: { pq_drain_idle_wait_ms: Math.round(this.$9) },
                }));
          }),
          (t.addAnnotations = function (t) {
            var e;
            (e = this.$3) == null || e.addAnnotations(t);
          }),
          (t.endSuccess = function (t) {
            var e = this.$3;
            e != null && (this.$16(e), e.endSuccess(t), (this.$3 = null));
          }),
          (t.endFail = function (t, n) {
            this.$14(t, n);
          }),
          (t.$16 = function (t) {
            var e,
              n = o("WAWebMessageReceiveFlow").takeOfflineResumeReceiveTotals(
                this.$13,
              );
            n != null && t.addAnnotations(n);
            var r = (e = this.$5) == null ? void 0 : e.call(this);
            r != null && t.addAnnotations({ bool: { is_blocking_resume: r } });
          }),
          (t.$15 = function (t, n) {
            var e;
            n > c || (e = this.$3) == null || e.addPoint(t + "_" + n);
          }),
          (t.$14 = function (t, n) {
            var e = this.$3;
            e != null &&
              (this.$16(e), e.endFail(t.valueOf(), n), (this.$3 = null));
          }),
          e
        );
      })(),
      C = new y();
    ((l.OfflineSyncMode = d),
      (l.OfflineSyncEntryPoint = m),
      (l.OfflineSyncPoint = p),
      (l.OfflineSyncEndReason = _),
      (l.OfflineSyncQpl = C));
  },
  98,
);
