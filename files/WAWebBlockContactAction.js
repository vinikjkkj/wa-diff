__d(
  "WAWebBlockContactAction",
  [
    "fbt",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebBlockUserJob",
    "WAWebBlocklistCollection",
    "WAWebBlocklistMigration",
    "WAWebBlocklistService",
    "WAWebBlocklistUtils",
    "WAWebChatCollection",
    "WAWebFrontendContactGetters",
    "WAWebMmSignalSharingLoggingEvents",
    "WAWebNoop",
    "WAWebQbmThreadLevelActionLogEventLazy",
    "WAWebSmb1pdConversionSignalAction",
    "WAWebStateUtils",
    "WAWebToastManager",
    "WAWebUpdateBlocklistDbJob",
    "WAWebWamBlockEventReporter",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p = m || (m = o("react")),
      _ = new Map();
    function f(e) {
      var t = e.bizOptOutArgs,
        n = e.blockEntryPoint,
        a = e.contact,
        i = e.qbmAttribution,
        l = e.showToast,
        s = l === void 0 ? !0 : l,
        u = e.skipCtwa1pdNbfSignal,
        c = o("WAWebBlocklistUtils").getBlockEventMetricFromBlockEntryPoint(n);
      o("WAWebWamBlockEventReporter").logBlockEvent({
        contact: a,
        blockEntryPoint: c,
        isBlock: !0,
      });
      var d = o("WAWebChatCollection").ChatCollection.get(a.id),
        m = {
          blockEntryPoint: c,
          chat: d,
          threadActionEntryPoint: "OTHER",
          threadLevelAction: "BLOCK",
        };
      (o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction(
        babelHelpers.extends({}, m, R(a) ? null : S(i)),
      ),
        o(
          "WAWebMmSignalSharingLoggingEvents",
        ).logMmSignalSharingBlockVerificationEvent({
          blockEntryPoint: n,
          chat: d,
          reason: t == null ? void 0 : t.reason,
          blockEntryPointMetric: c,
        }),
        o(
          "WAWebMmSignalSharingLoggingEvents",
        ).logMmSignalSharingUserBlockWithReasonEvent({
          chat: d,
          reason: t == null ? void 0 : t.reason,
          blockEntryPointMetric: c,
        }));
      var p = y(o("WAWebStateUtils").unproxy(a), !0, n, t, void 0, s);
      return (
        u !== !0 &&
          d != null &&
          p
            .then(function () {
              return o(
                "WAWebSmb1pdConversionSignalAction",
              ).log1pdBlockConversionSignal(d);
            })
            .catch(r("WAWebNoop")),
        p
      );
    }
    function g(e, t) {
      var n = o("WAWebBlocklistUtils").getBlockEventMetricFromBlockEntryPoint(
        t,
      );
      return (
        o("WAWebWamBlockEventReporter").logBlockEvent({
          contact: e,
          blockEntryPoint: n,
          isBlock: !1,
        }),
        y(o("WAWebStateUtils").unproxy(e), !1, t)
      );
    }
    async function h(e) {
      var t = await o(
          "WAWebUpdateBlocklistDbJob",
        ).updateBlockingStatusForPSAUser(e),
        n = e;
      t
        ? o("WAWebBlocklistCollection").BlocklistCollection.add({ id: n })
        : o("WAWebBlocklistCollection").BlocklistCollection.remove(n);
    }
    function y(e, t, n, r, a, i) {
      i === void 0 && (i = !0);
      var l = e.isContactBlocked,
        s = t && l,
        u = !t && !l;
      if (s || u) return Promise.resolve(void 0);
      var c = b({
        action: t ? "block" : "unblock",
        bizOptOutArgs: r,
        contact: e,
        entryPoint: n,
      }).then(async function (e) {
        if (e && e.errorCode != null)
          throw new (o("WAWebBackendErrors").ServerStatusCodeError)(
            e.errorCode,
            e.errorText,
          );
        var n = e.targetWid;
        (await (
          o("WAWebBackendRuntime").isWebDiBackendEnabled()
            ? o("WAWebBackendRuntime").runtime(
                o("WAWebBlocklistService").BlocklistService,
              ).updateBlocklistDbJob
            : o("WAWebUpdateBlocklistDbJob").updateBlocklistDbJob
        )(n, t),
          t
            ? o("WAWebBlocklistCollection").BlocklistCollection.add({ id: n })
            : o("WAWebBlocklistCollection").BlocklistCollection.remove(n));
      });
      t && E(L(e), c);
      var d = function () {
          return y(e, !t, n, r, a);
        },
        m = function () {
          return y(e, t, n, r, a);
        };
      return (
        i &&
          C({ action: c, block: t, contact: e, redo: m, toastId: a, undo: d }),
        c
      );
    }
    function C(t) {
      var n = t.action,
        r = t.block,
        a = t.contact,
        i = t.redo,
        l = t.toastId,
        u = l === void 0 ? o("WAWebActionToast.react").genId() : l,
        c = t.undo,
        d = o("WAWebFrontendContactGetters").getFormattedName(a),
        m = r
          ? new (o("WAWebActionToast.react").ActionType)(
              s._(/*BTDS*/ "", [s._param("member", d)]),
            )
          : new (o("WAWebActionToast.react").ActionType)(
              s._(/*BTDS*/ "", [s._param("member", d)]),
            ),
        _ = n
          .then(function () {
            var e = r
              ? s._(/*BTDS*/ "", [s._param("member", d)])
              : s._(/*BTDS*/ "", [s._param("member", d)]);
            return new (o("WAWebActionToast.react").ActionType)(e, {
              actionText: s._(/*BTDS*/ ""),
              actionHandler: c,
            });
          })
          .catch(function (t) {
            if (t instanceof o("WAWebBackendErrors").ServerStatusCodeError) {
              if (t.statusCode >= 400)
                throw r
                  ? new (o("WAWebActionToast.react").ActionType)(
                      s._(/*BTDS*/ "", [s._param("member", d)]),
                    )
                  : new (o("WAWebActionToast.react").ActionType)(
                      s._(/*BTDS*/ "", [s._param("member", d)]),
                    );
            } else {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "action:setBlock dropped",
                  ])),
              );
              var n = r
                ? s._(/*BTDS*/ "", [s._param("member", d)])
                : s._(/*BTDS*/ "", [s._param("member", d)]);
              throw new (o("WAWebActionToast.react").ActionType)(n, {
                actionText: s._(/*BTDS*/ ""),
                actionHandler: i,
              });
            }
          });
      o("WAWebToastManager").ToastManager.open(
        p.jsx(o("WAWebActionToast.react").ActionToast, {
          id: u,
          initialAction: m,
          pendingAction: _,
        }),
      );
    }
    async function b(e) {
      var t = e.action,
        n = e.bizOptOutArgs,
        r = e.contact,
        a = e.entryPoint;
      if (r.id.isPSA()) {
        var i = await o("WAWebBlockUserJob").blockUnblockPSAUser(t);
        return i != null && i.errorCode ? i : { targetWid: r.id };
      }
      if (o("WAWebBlocklistMigration").isBlocklistMigrated()) {
        var l = v(r, a),
          s = await o("WAWebBlockUserJob").blockUnblockUser({
            lid: l,
            action: t,
            bizOptOutArgs: n,
          });
        return s.errorCode != null ? s : { targetWid: l };
      }
      var u = r.id,
        c = r.phoneNumber,
        d = t === "block" && u.isLid(),
        m = d && c != null ? c : u,
        p = await o("WAWebBlockUserJob").blockUnblockUser({
          wid: m,
          action: t,
          bizOptOutArgs: n,
        });
      return p.errorCode != null ? p : { targetWid: m };
    }
    function v(e, t) {
      var n = e.id;
      if (n.isLid()) return n;
      var r = o("WAWebChatCollection").ChatCollection.get(n);
      if (r) {
        if (r.accountLid) return r.accountLid;
        var a =
          "[blocklist] no accountLid for chat: " +
          r.id.toLogString() +
          ", entryPoint: " +
          (t == null ? "null" : t);
        throw (
          o("WALogger")
            .ERROR(
              u || (u = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
              a,
            )
            .sendLogs("blocklist-no-accountlid-chat"),
          a
        );
      }
      var i =
        "[blocklist] trying to block a pn contact (id: " +
        n.toLogString() +
        ") without a chat,  entryPoint: " +
        (t == null ? "null" : t);
      throw (
        o("WALogger")
          .ERROR(
            c || (c = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
            i,
          )
          .sendLogs("blocklist-pn-contact-without-chat"),
        i
      );
    }
    function S(e) {
      try {
        var t;
        return e == null || (t = e()) == null ? void 0 : t(!0);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[qbm] block attribution claim failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("qbm-block-attribution-claim-failed"),
          null
        );
      }
    }
    function R(e) {
      var t = L(e);
      return (
        e.isContactBlocked ||
        o("WAWebBlocklistCollection").BlocklistCollection.get(t) != null ||
        _.has(t)
      );
    }
    function L(e) {
      var t, n;
      return e.id.isLid()
        ? e.id
        : (t =
              (n = o("WAWebChatCollection").ChatCollection.get(e.id)) == null
                ? void 0
                : n.accountLid) != null
          ? t
          : e.id;
    }
    function E(e, t) {
      var n;
      (_.set(e, ((n = _.get(e)) != null ? n : 0) + 1),
        t.catch(r("WAWebNoop")).finally(function () {
          var t,
            n = ((t = _.get(e)) != null ? t : 1) - 1;
          n > 0 ? _.set(e, n) : _.delete(e);
        }));
    }
    ((l.blockContact = f),
      (l.unblockContact = g),
      (l.updatePSAUserBlockingStatus = h));
  },
  226,
);
