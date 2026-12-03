__d(
  "WAWebInboundMsgPersistedQueueAdapter",
  [
    "Promise",
    "WALogger",
    "WAResolvable",
    "WAWebBoolFunc",
    "WAWebMessageCacheOneQueueFlushable",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 0.01,
      c = {
        flushable: o("WAWebMessageCacheOneQueueFlushable")
          .messageCacheOneQueueFlushable,
        intake: null,
        sendReceipts: function () {
          return (s || (s = n("Promise"))).resolve();
        },
        waitForDrainIdle: function () {
          return (s || (s = n("Promise"))).resolve();
        },
      },
      d = c,
      m = null,
      p = !1,
      _ = r("WAWebNoop"),
      f = !1,
      g = o("WAWebBoolFunc").returnFalse,
      h = o("WAWebBoolFunc").returnFalse,
      y = !1;
    function C(e) {
      d = e;
    }
    function b() {
      ((d = c),
        (m = null),
        (p = !1),
        (_ = r("WAWebNoop")),
        (f = !1),
        (g = o("WAWebBoolFunc").returnFalse),
        (h = o("WAWebBoolFunc").returnFalse),
        (y = !1));
    }
    function v(e) {
      g = e;
    }
    function S() {
      return g();
    }
    function R(e) {
      h = e;
    }
    function L() {
      return d.intake != null && h();
    }
    function E() {
      return d !== c;
    }
    function k() {
      m != null || (m = new (o("WAResolvable").Resolvable)());
    }
    function I(e) {
      var t;
      ((e == null ? void 0 : e.timedOut) === !0 && (p = !0),
        (t = m) == null || t.resolve());
    }
    function T() {
      return p;
    }
    function D() {
      return m != null && !m.resolveWasCalled();
    }
    function x() {
      var e, t;
      return (e = (t = m) == null ? void 0 : t.promise) != null
        ? e
        : (s || (s = n("Promise"))).resolve();
    }
    function $() {
      y = !0;
    }
    function P() {
      return y;
    }
    function N(e) {
      ((_ = e), f && e());
    }
    function M() {
      f || ((f = !0), I({ timedOut: !0 }), _());
    }
    function w() {
      return f;
    }
    var A = {
      flush: function (t, n, r, o) {
        return d.flushable.flush(t, n, r, o);
      },
    };
    function F() {
      return d.intake;
    }
    function O() {
      return d.sendReceipts();
    }
    function B() {
      var e =
        m == null
          ? d.waitForDrainIdle()
          : m.promise.then(function () {
              return d.waitForDrainIdle();
            });
      return e.catch(U);
    }
    function W(e) {
      var t;
      return (t =
        d.waitForStartupChatsDrained == null
          ? void 0
          : d.waitForStartupChatsDrained(e)) != null
        ? t
        : (s || (s = n("Promise"))).resolve();
    }
    function q() {
      var e;
      return (e =
        d.pauseDrainUntilMainStreamReady == null
          ? void 0
          : d.pauseDrainUntilMainStreamReady()) != null
        ? e
        : (s || (s = n("Promise"))).resolve();
    }
    function U(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[inbound-msg-queue] the wait for the drain failed",
            ])),
        )
        .catching(r("getErrorSafe")(t))
        .tags("messaging")
        .sendLogs("inbound-msg-drain-wait-failed", { sampling: u });
    }
    ((l.setInboundMsgPersistedQueueHooks = C),
      (l.resetInboundMsgPersistedQueueHooks = b),
      (l.setInboundMsgSignalStateHold = v),
      (l.shouldHoldInboundMsgSignalState = S),
      (l.setOneQueueTasksCheck = R),
      (l.hasStanzasWaitingForIntake = L),
      (l.isInboundMsgPersistedQueueRegistered = E),
      (l.armInboundMsgQueueRegistration = k),
      (l.settleInboundMsgQueueRegistration = I),
      (l.hasInboundMsgQueueRegistrationTimedOut = T),
      (l.isInboundMsgQueueRegistrationPending = D),
      (l.whenInboundMsgQueueRegistered = x),
      (l.latchInboundMsgOrder = $),
      (l.isInboundMsgOrderLatched = P),
      (l.setInboundMsgQueueStop = N),
      (l.stopInboundMsgQueue = M),
      (l.isInboundMsgQueueStopped = w),
      (l.inboundMsgPersistedQueueAdapterFlushable = A),
      (l.getInboundMsgIntake = F),
      (l.sendInboundMsgPersistedQueueReceipts = O),
      (l.waitForInboundMsgDrainIdle = B),
      (l.waitForInboundMsgStartupChatsDrained = W),
      (l.pauseInboundMsgDrainUntilMainStreamReady = q));
  },
  98,
);
