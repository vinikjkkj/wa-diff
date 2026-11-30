__d(
  "ProfilingCounters",
  [
    "ErrorPubSub",
    "ExecutionContextObservers",
    "OnDemandExecutionContextObserver",
    "ProfilingCountersStore",
    "TimeSlice",
    "err",
    "performanceAbsoluteNow",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    (c || (c = r("performanceAbsoluteNow")))();
    var d = {
        ALL: "ALL",
        ONLY_ON_CONTINUATIONS_AND_FIRST_EXEC:
          "ONLY_ON_CONTINUATIONS_AND_FIRST_EXEC",
      },
      m = 100,
      p = [],
      _ = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.onNewContextCreatedWhileEnabled = function (t, n, r) {
            return f
              .currentContext()
              .getPropagatedContextForChild(!!(r && r.isContinuation));
          }),
          (r.onBeforeContextStartedWhileEnabled = function (t, n, r) {
            var e = r && r.propagateCounterAttribution,
              o = null;
            if (t.executionNumber > 0 && n) {
              var a = null;
              for (var i of Object.entries(n)) {
                var l = i[0],
                  s = i[1],
                  u = s.propagationType;
                u !== "ONLY_ON_CONTINUATIONS_AND_FIRST_EXEC" &&
                  (a == null && (a = {}), (a[l] = s));
              }
              o = a;
            } else o = n;
            var c = f
                .currentContext()
                .getExecutionContext(!!(r && r.isContinuation), o),
              m = new f(!1, c, t.contextID);
            return (
              e != null && m.addAttribution(e, d.ALL),
              f.nestContext(m),
              null
            );
          }),
          (r.onAfterContextEndedWhileEnabled = function (n, r, a, i) {
            var t = f.unnestContext();
            n.isRoot &&
              (e || (e = o("ProfilingCountersStore")))
                .getInstance()
                .pushElement(t);
          }),
          (r.getBeforeID = function () {
            return (u || (u = o("ExecutionContextObservers"))).beforeIDs
              .PROFILING_COUNTERS;
          }),
          (r.getAfterID = function () {
            return (u || (u = o("ExecutionContextObservers"))).afterIDs
              .PROFILING_COUNTERS;
          }),
          (r.onDisable = function () {
            f.resetState();
          }),
          n
        );
      })(r("OnDemandExecutionContextObserver")),
      f = (function () {
        function e(e, t, n) {
          ((this.isGlobal = e),
            (this.propagatedAttributions = t),
            (this.newAttributions = null),
            (this.active = null),
            (this.processedNestedContexts = null),
            (this.newAttributionsCount = 0),
            (this.$1 = n));
        }
        ((e.getObserver = function () {
          return (e.$2 || (e.$2 = new _()), e.$2);
        }),
          (e.wrapInSingleContext = function (n) {
            var t = new e(!1, null, 0);
            return (
              n.forEach(function (e) {
                return t.$3(e, !1);
              }),
              t
            );
          }),
          (e.startTiming = function (n) {
            return e.currentContext().getActiveCounters().startTiming(n);
          }),
          (e.stopTiming = function (n) {
            return e.currentContext().getActiveCounters().stopTiming(n);
          }),
          (e.currentContext = function () {
            return p[p.length - 1];
          }));
        var t = e.prototype;
        return (
          (t.addAttribution = function (t, n) {
            return (
              this.$4(t) ||
                (this.newAttributions == null && (this.newAttributions = {}),
                (this.newAttributions[t] = {
                  newCounterIdx: this.newAttributionsCount,
                  propagationType: n,
                  snapshotAtStart: this.hasActiveCounters()
                    ? this.getActiveCounters().getTotals()
                    : null,
                }),
                this.newAttributionsCount++),
              this
            );
          }),
          (t.$5 = function (t, n) {
            return n != null && n[t] != null;
          }),
          (t.$4 = function (t) {
            return (
              this.$5(t, this.propagatedAttributions) ||
              this.$5(t, this.newAttributions)
            );
          }),
          (e.$6 = function (t, n, r) {
            for (var e = 0; e < r.length; e++) {
              var o = r[e],
                a = o[0],
                i = o[1],
                l = i.propagationType;
              (l === d.ALL || n) && (t[a] = i);
            }
          }),
          (t.getPropagatedContextForChild = function (n) {
            var t;
            if (this.newAttributions == null) {
              if (this.propagatedAttributions == null || n)
                return this.propagatedAttributions;
              t = Object.entries(this.propagatedAttributions);
              for (var r = !0, o = 0; o < t.length; o++) {
                var a = t[o],
                  i = a[0],
                  l = a[1];
                if (
                  l.propagationType === d.ONLY_ON_CONTINUATIONS_AND_FIRST_EXEC
                ) {
                  r = !1;
                  break;
                }
              }
              if (r) return this.propagatedAttributions;
            }
            var s = {};
            return (
              this.propagatedAttributions != null &&
                e.$6(s, n, t || Object.entries(this.propagatedAttributions)),
              this.newAttributions != null &&
                e.$6(s, n, Object.entries(this.newAttributions)),
              s
            );
          }),
          (t.getExecutionContext = function (n, r) {
            var t = n ? this.getPropagatedContextForChild(n) || {} : {};
            return (r && e.$6(t, n, Object.entries(r)), t);
          }),
          (t.getActiveCounters = function () {
            return (
              this.active == null && (this.active = new g()),
              this.active
            );
          }),
          (t.$7 = function () {
            return this.isGlobal;
          }),
          (t.hasActiveCounters = function () {
            return this.active != null;
          }),
          (e.nestContext = function (t) {
            p.push(t);
          }),
          (e.unnestContext = function () {
            if (p.length === 1)
              throw r("err")("popping off the global context");
            var t = p.pop();
            if (t.hasActiveCounters()) var n = t.getActiveCounters();
            return (
              (t.hasActiveCounters() || t.processedNestedContexts != null) &&
                e.currentContext().$3(t),
              t
            );
          }),
          (t.$3 = function (t, n) {
            (n === void 0 && (n = !0),
              !this.$7() &&
                ((n &&
                  this.processedNestedContexts != null &&
                  this.processedNestedContexts.length >= m) ||
                  ((this.processedNestedContexts =
                    this.processedNestedContexts || []),
                  this.processedNestedContexts.push(t))));
          }),
          (t.getTimeSliceContextID = function () {
            return this.$1;
          }),
          (e.resetState = function () {
            p = [new e(!0, null, 0)];
          }),
          (e.getHandle = function () {
            return h;
          }),
          e
        );
      })();
    f.AttributionPropagation = d;
    var g = (function () {
      function e() {
        ((this.$1 = null), (this.$2 = null), (this.$3 = null));
      }
      var t = e.prototype;
      return (
        (t.startTiming = function (n) {
          var t = e.$4++,
            o = { value: 0, counter: n, id: t, lastStartTime: 0 },
            a = this.$1 || [];
          ((this.$2 = this.$2 || {}), (this.$2[t] = a.length), a.push(o));
          var i = (c || (c = r("performanceAbsoluteNow")))();
          if (((o.lastStartTime = i), a.length > 1)) {
            var l = a[a.length - 2];
            l.value += i - l.lastStartTime;
          }
          return ((this.$1 = a), t);
        }),
        (t.stopTiming = function (t) {
          var e = (c || (c = r("performanceAbsoluteNow")))(),
            n = this.$2,
            o = this.$1;
          if (n == null || o == null) {
            var a = r("err")("token does not match the counter context");
            return ((s || (s = r("ErrorPubSub"))).reportError(a), 0);
          }
          var i = n[t];
          if ((delete n[t], i == null || o[i] == null)) return 0;
          for (var l = null, u = 0; o.length - 1 > i; ) {
            var d = o.pop();
            ((u += d.value),
              delete n[d.id],
              l == null && d.lastStartTime != null && (l = d.lastStartTime));
          }
          var m = o.pop(),
            p = l != null && l ? l : null;
          ((m.value += e - (p != null ? p : m.lastStartTime)), (m.value += u));
          var _ = this.$3 || {};
          return (
            (_[m.counter] = _[m.counter] || 0),
            (_[m.counter] += m.value),
            o.length > 0 && (o[o.length - 1].lastStartTime = e),
            (this.$1 = o),
            (this.$3 = _),
            (this.$2 = n),
            m.value
          );
        }),
        (t.getTotals = function () {
          return babelHelpers.extends({}, this.$3 || {});
        }),
        (t.openCounterCount = function () {
          return this.$1 != null ? this.$1.length : 0;
        }),
        e
      );
    })();
    ((g.$4 = 1),
      p.push(new f(!0, null, 0)),
      r("TimeSlice").registerExecutionContextObserver(f.getObserver()));
    var h = f.getObserver().expressInterest();
    ((t.ProfilingCounters = f), (l.default = f));
  },
  99,
);
