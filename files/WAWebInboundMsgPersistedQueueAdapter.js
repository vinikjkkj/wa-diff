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
    function R() {
      var e;
      return (e = d.hasUnflushedWork == null ? void 0 : d.hasUnflushedWork()) !=
        null
        ? e
        : !1;
    }
    function L(e) {
      h = e;
    }
    function E() {
      return d.intake != null && h();
    }
    function k() {
      return d !== c;
    }
    function I() {
      m != null || (m = new (o("WAResolvable").Resolvable)());
    }
    function T(e) {
      var t;
      ((e == null ? void 0 : e.timedOut) === !0 && (p = !0),
        (t = m) == null || t.resolve());
    }
    function D() {
      return p;
    }
    function x() {
      return m != null && !m.resolveWasCalled();
    }
    function $() {
      var e, t;
      return (e = (t = m) == null ? void 0 : t.promise) != null
        ? e
        : (s || (s = n("Promise"))).resolve();
    }
    function P() {
      y = !0;
    }
    function N() {
      return y;
    }
    function M(e) {
      ((_ = e), f && e());
    }
    function w() {
      f || ((f = !0), T({ timedOut: !0 }), _());
    }
    function A() {
      return f;
    }
    var F = {
      flush: function (t, n, r, o) {
        return d.flushable.flush(t, n, r, o);
      },
    };
    function O() {
      return d.intake;
    }
    function B() {
      return d.sendReceipts();
    }
    function W() {
      var e =
        m == null
          ? d.waitForDrainIdle()
          : m.promise.then(function () {
              return d.waitForDrainIdle();
            });
      return e.catch(H);
    }
    function q(e) {
      if (e.length === 0) return W();
      var t = function () {
          return d.waitForChatDrained != null
            ? d.waitForChatDrained(e)
            : d.waitForDrainIdle();
        },
        n = m == null ? t() : m.promise.then(t);
      return n.catch(H);
    }
    function U() {
      d.promoteStartupChats == null || d.promoteStartupChats();
    }
    function V() {
      var e;
      return (e =
        d.pauseDrainUntilMainStreamReady == null
          ? void 0
          : d.pauseDrainUntilMainStreamReady()) != null
        ? e
        : (s || (s = n("Promise"))).resolve();
    }
    function H(t) {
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
      (l.hasUnflushedInboundMsgWork = R),
      (l.setOneQueueTasksCheck = L),
      (l.hasStanzasWaitingForIntake = E),
      (l.isInboundMsgPersistedQueueRegistered = k),
      (l.armInboundMsgQueueRegistration = I),
      (l.settleInboundMsgQueueRegistration = T),
      (l.hasInboundMsgQueueRegistrationTimedOut = D),
      (l.isInboundMsgQueueRegistrationPending = x),
      (l.whenInboundMsgQueueRegistered = $),
      (l.latchInboundMsgOrder = P),
      (l.isInboundMsgOrderLatched = N),
      (l.setInboundMsgQueueStop = M),
      (l.stopInboundMsgQueue = w),
      (l.isInboundMsgQueueStopped = A),
      (l.inboundMsgPersistedQueueAdapterFlushable = F),
      (l.getInboundMsgIntake = O),
      (l.sendInboundMsgPersistedQueueReceipts = B),
      (l.waitForInboundMsgDrainIdle = W),
      (l.waitForInboundMsgChatDrained = q),
      (l.promoteInboundMsgStartupChats = U),
      (l.pauseInboundMsgDrainUntilMainStreamReady = V));
  },
  98,
);
