__d(
  "WAWebCustomerManagerQplAttempt",
  [
    "WAWebCustomerManagerQplAttemptGuards",
    "WAWebCustomerManagerQplAttemptLifecycle",
    "WAWebCustomerManagerQplGating",
    "WAWebEncryptedRid",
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
      var l = e,
        s = n.scope === "server_ack";
      if (!d(t, l, i, !s)) return null;
      var u = o(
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
          s,
        );
      });
      return (
        u == null &&
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return o("WAWebQplFlowWrapper").QPL.markerDiscard(t, {
                instanceKey: l,
              });
            },
          ),
        u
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
    function d(e, t, n, r) {
      var a = o(
        "WAWebCustomerManagerQplAttemptGuards",
      ).observeCustomerManagerQpl(function () {
        return (
          o("WAWebQplFlowWrapper").QPL.markerStart(e, {
            cancelOnUnload: r,
            instanceKey: t,
            timestamp: n,
            trackedForLoss: !0,
          }),
          o("WAWebQplFlowWrapper").QPL.isMarkerOn(e, { instanceKey: t })
        );
      });
      return (
        a == null &&
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return o("WAWebQplFlowWrapper").QPL.markerDiscard(e, {
                instanceKey: t,
              });
            },
          ),
        a === !0 &&
          o("WAWebCustomerManagerQplAttemptGuards").observeCustomerManagerQpl(
            function () {
              return m(e, t);
            },
          ),
        a === !0
      );
    }
    function m(e, t) {
      var n = o("WAWebEncryptedRid").getEncryptedRid();
      n != null &&
        n !== "" &&
        o("WAWebQplFlowWrapper").QPL.markerAnnotate(
          e,
          { string: { encrypted_rid: n } },
          { instanceKey: t },
        );
    }
    ((l.captureCustomerManagerQplTimestamp = s),
      (l.startCustomerManagerQplAttempt = u));
  },
  98,
);
