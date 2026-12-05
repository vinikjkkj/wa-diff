__d(
  "WAWebCustomerManagerQplAttempt",
  [
    "WAWebCustomerManagerQplAttemptGuards",
    "WAWebCustomerManagerQplAttemptLifecycle",
    "WAWebCustomerManagerQplGating",
    "WAWebQplFlowWrapper",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s(e) {
      return (
        e === void 0 && (e = !0),
        e &&
        o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
          o("WAWebCustomerManagerQplGating").customerManagerQplEnabled,
        ) !== !0
          ? null
          : o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return o("WAWebQplFlowWrapper").QPL.currentTimestamp();
              },
            )
      );
    }
    function u(t, n, r, a) {
      r === void 0 && (r = 9e4);
      var i = c(r, a);
      if (i == null) return null;
      e += 1;
      var l = e;
      if (!d(t, l, i)) return null;
      var s = o(
        "WAWebCustomerManagerQplAttemptGuards",
      ).observeCustomerManagerQpl(function () {
        return o(
          "WAWebCustomerManagerQplAttemptLifecycle",
        ).createCustomerManagerQplAttemptLifecycle(
          t,
          l,
          babelHelpers.extends({}, n),
          i,
          r,
        );
      });
      return (
        s == null &&
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return o("WAWebQplFlowWrapper").QPL.markerDiscard(t, {
                instanceKey: l,
              });
            },
          ),
        s
      );
    }
    function c(e, t) {
      if (
        o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
          o("WAWebCustomerManagerQplGating").customerManagerQplEnabled,
        ) !== !0 ||
        !o("WAWebCustomerManagerQplAttemptGuards").validTimeout(e)
      )
        return null;
      var n =
        t != null
          ? t
          : o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
              function () {
                return o("WAWebQplFlowWrapper").QPL.currentTimestamp();
              },
            );
      return n != null && o("WAWebCustomerManagerQplAttemptGuards").validTime(n)
        ? n
        : null;
    }
    function d(e, t, n) {
      var r = o(
        "WAWebCustomerManagerQplAttemptGuards",
      ).observeCustomerManagerQpl(function () {
        return (
          o("WAWebQplFlowWrapper").QPL.markerStart(e, {
            cancelOnUnload: !0,
            instanceKey: t,
            timestamp: n,
            trackedForLoss: !0,
          }),
          o("WAWebQplFlowWrapper").QPL.isMarkerOn(e, { instanceKey: t })
        );
      });
      return (
        r == null &&
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return o("WAWebQplFlowWrapper").QPL.markerDiscard(e, {
                instanceKey: t,
              });
            },
          ),
        r === !0
      );
    }
    ((l.captureCustomerManagerQplTimestamp = s),
      (l.startCustomerManagerQplAttempt = u));
  },
  98,
);
