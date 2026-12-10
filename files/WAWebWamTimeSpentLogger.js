__d(
  "WAWebWamTimeSpentLogger",
  [
    "WAWebCmd",
    "WAWebListenerEntry",
    "WAWebPathfinderLifecycle",
    "WAWebTimeSpentLoggingBitArray",
    "WAWebTimeSpentLoggingNavigation",
    "WAWebTimeSpentLoggingSession",
    "WAWebUseIdleSessionRotation",
    "WAWebUserActivityWamEvent",
    "WAWebUserPrefsKeys",
    "WAWebWamTimeSpentArray",
    "react",
    "useLazyRef",
    "useWAWebListener",
    "useWAWebStableCallback",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useRef,
      d = -5,
      m = [
        { source: window, name: "focus" },
        { source: document, name: "wheel" },
        { source: document, name: "keydown" },
        { source: document, name: "mouseover" },
        { source: document, name: "mousemove" },
        { source: document, name: "click" },
        { source: document, name: "scroll" },
      ],
      p = function (t) {
        var e = new (o("WAWebUserActivityWamEvent").UserActivityWamEvent)({
          userActivitySessionId: t.sessionId,
          userActivityStartTime: t.startTime,
          userActivityBitmapLen: t.bitmapLen,
          userActivityBitmapLow: t.bitmap[0],
          userActivitySessionSeq: t.sessionSeq,
          userActivitySessionCum: t.sessionCum,
        });
        (t.bitmapLen > 32 && (e.userActivityBitmapHigh = t.bitmap[1]),
          e.commit());
      };
    function _() {
      var e,
        t = r("useLazyRef")(function () {
          return Date.now();
        }),
        n = c(-1),
        a = c(-1),
        i = r("useLazyRef")(function () {
          return new (r("WAWebWamTimeSpentArray"))({ loggingCallback: p });
        }),
        l = r("useLazyRef")(
          o("WAWebTimeSpentLoggingSession").createTimeSpentArray,
        ),
        s = function (r) {
          var e = i.current,
            o = l.current;
          if (!(!e && !o)) {
            if (r instanceof MouseEvent) {
              if (
                r.pageX === n.current &&
                r.pageY === a.current &&
                r.type !== "click"
              )
                return;
              ((n.current = r.pageX), (a.current = r.pageY));
            }
            var s = f(t.current);
            s != null &&
              ((t.current = s.now),
              s.shouldUpdateArrays &&
                (e == null || e.update(t.current),
                o == null || o.update(t.current)));
          }
        },
        d = function () {
          (i.current &&
            (i.current.ship(function (e) {
              o("WAWebTimeSpentLoggingBitArray").stashBitarrayData(
                e,
                o("WAWebUserPrefsKeys").KEYS.USER_ACTIVITY_TIME_SPENT_EVENT,
              );
            }),
            (i.current = null)),
            l.current &&
              (l.current.ship(function (e) {
                o("WAWebTimeSpentLoggingBitArray").stashBitarrayData(
                  o("WAWebTimeSpentLoggingSession").preprocessTsArrayData(e),
                  o("WAWebUserPrefsKeys").KEYS.TIME_SPENT_BITARRAY_EVENT,
                );
              }),
              (i.current = null)),
            o(
              "WAWebTimeSpentLoggingNavigation",
            ).setPendingBackgroundNavigation());
        };
      (u(
        function () {
          return (
            o("WAWebTimeSpentLoggingBitArray").flushBitarrays(
              o("WAWebUserPrefsKeys").KEYS.USER_ACTIVITY_TIME_SPENT_EVENT,
              p,
            ),
            function () {
              i.current && (i.current.ship(), (i.current = null));
            }
          );
        },
        [i],
      ),
        u(
          function () {
            return (
              o("WAWebTimeSpentLoggingBitArray").flushBitarrays(
                o("WAWebUserPrefsKeys").KEYS.TIME_SPENT_BITARRAY_EVENT,
                o("WAWebTimeSpentLoggingBitArray").postTsBitArrayEvent,
              ),
              function () {
                l.current && (l.current.ship(), (l.current = null));
              }
            );
          },
          [l],
        ),
        o("WAWebUseIdleSessionRotation").useIdleSessionRotation(
          o("WAWebPathfinderLifecycle").handlePathfinderSessionRotated,
        ),
        (e = o("useWAWebListener")).useListener(window, "beforeunload", d),
        e.useListener(
          window,
          "blur",
          o("WAWebTimeSpentLoggingNavigation").logTsBackgroundNavigation,
        ),
        e.useListener(o("WAWebCmd").Cmd, "logout_from_bridge", function () {
          o("WAWebTimeSpentLoggingNavigation").logTsBackgroundNavigation();
        }),
        e.useListener(
          window,
          "focus",
          o("WAWebTimeSpentLoggingNavigation").logTsForegroundNavigation,
        ));
      var _ = r("useWAWebStableCallback")(s);
      return (
        e.useListeners(
          m.map(function (e) {
            var t = e.name,
              n = e.source;
            return o("WAWebListenerEntry").listenerEntry(n, t, _, {
              passive: !0,
              capture: !0,
            });
          }),
        ),
        null
      );
    }
    function f(e) {
      var t = Date.now(),
        n = t - e;
      return n > 0
        ? { now: t, shouldUpdateArrays: !0 }
        : n < d
          ? { now: t, shouldUpdateArrays: !1 }
          : null;
    }
    l.default = _;
  },
  98,
);
