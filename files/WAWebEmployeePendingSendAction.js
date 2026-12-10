__d(
  "WAWebEmployeePendingSendAction",
  [
    "fbt",
    "WAAbortError",
    "WALogger",
    "WATimeUtils",
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeePendingActionBusy",
    "WAWebEmployeePendingActionGate",
    "WAWebEmployeePendingActionStore",
    "WAWebEmployeePendingActionUsage",
    "WAWebEmployeePendingDraftSnapshot",
    "WAWebLidMigrationUtils",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebSlashCommandsInput",
    "WAWebSlashCommandsRegistry",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUpdateDraftMessageChatAction",
    "WAWebWidFactory",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m = d || (d = o("react")),
      p = "dialog_send",
      _ = 4096,
      f = 9,
      g = 10,
      h = null,
      y = 1e4,
      C = 1e4,
      b = 300,
      v = 24;
    async function S(e, t, n, r) {
      r === void 0 && (r = o("WAWebBoolFunc").returnTrue);
      var a = !1;
      try {
        await R(e, t, n, function () {
          return ((a = r()), a);
        });
      } finally {
        a && o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce);
      }
    }
    async function R(e, t, n, r) {
      var a = e.text,
        i = e.transport,
        l = e.claimed != null;
      try {
        var s = await t.waitForText(a, y, n);
        if (n.aborted || !r()) return;
        if (!s) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            i,
            "edited",
          );
          return;
        }
        var u = e.claimed != null ? e.claimed.source : await z(e, n);
        if (u === void 0) return;
        l = !0;
        var c = j(t, a, n);
        if (c != null) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            i,
            c,
          );
          return;
        }
        if (!(await t.send(a))) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            i,
            "send_error",
          );
          return;
        }
        (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          p,
          i,
          "pending_action_done",
        ),
          o("WAWebToastManager").ToastManager.open(
            m.jsx(o("WAWebToast.react").Toast, { msg: K(u) }),
          ));
      } catch (e) {
        Q(i, l ? "send_error" : "claim_error", e);
      }
    }
    async function L(e, t, n, r, a) {
      var i = e.existingGroupName,
        l = e.text,
        s = e.transport,
        u = !1;
      try {
        var c;
        if ((await Promise.resolve(), n.aborted || !r())) return;
        u = !0;
        var d =
            (c = o("WAWebChatCollection").ChatCollection.get(e.groupId)) == null
              ? void 0
              : c.draftMessage,
          _ = await M(l, t, n, a);
        if (_ != null) {
          k(e, _, d);
          return;
        }
        if (!(await t.send(l))) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            s,
            "send_error",
          );
          return;
        }
        (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          p,
          s,
          "pending_action_done",
        ),
          o("WAWebToastManager").ToastManager.open(
            m.jsx(o("WAWebToast.react").Toast, { msg: N(i) }),
          ));
      } catch (e) {
        Q(s, "send_error", e);
      } finally {
        u && o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce);
      }
    }
    function E(t, n) {
      var a,
        i = t.existingGroupName,
        l = t.groupId,
        s = t.text,
        c = t.transport;
      o("WAWebEmployeePendingActionUsage").logPendingActionFallback(p, c, n);
      var d = o("WAWebChatCollection").ChatCollection.get(l);
      if (d == null) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[employee_pending_actions] unsent group message has no chat",
              ])),
          )
          .sendLogs("employee-pending-group-message-no-chat");
        return;
      }
      var m = U(d),
        _ = T(i != null ? i : d.title());
      if (m.text !== "" && m.text !== s) {
        $(D(_, i != null));
        return;
      }
      (((a = d.draftMessage) == null ? void 0 : a.text) !== s &&
        o("WAWebUpdateDraftMessageChatAction")
          .updateDraftMessageChat(l, {
            text: s,
            timestamp: o("WATimeUtils").unixTime(),
          })
          .catch(o("WAAbortError").catchAbort(r("WAWebNoop")))
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[employee_pending_actions] saving an unsent group message as a draft failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("employee-pending-group-message-draft-failed");
          }),
        $(x(_)));
    }
    function k(e, t, n) {
      if (I(e.groupId, n)) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          p,
          e.transport,
          t,
        );
        return;
      }
      E(e, t);
    }
    function I(e, t) {
      var n = o("WAWebChatCollection").ChatCollection.get(e);
      if (n == null) return !1;
      var r = U(n);
      return r.text === "" && (r.isComposerOpen || n.draftMessage !== t);
    }
    function T(e) {
      var t = Array.from(e);
      return t.length <= v ? e : t.slice(0, v - 1).join("") + "\u2026";
    }
    function D(e, t) {
      return t
        ? s._(/*BTDS*/ "", [s._param("group name", e)])
        : s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function x(e) {
      return s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    function $(e) {
      o("WAWebToastManager").ToastManager.open(
        m.jsx(o("WAWebToast.react").Toast, { msg: e }),
      );
    }
    function P(e, t, n) {
      return new Promise(function (a) {
        if (n.aborted) {
          a(!1);
          return;
        }
        var i,
          l = r("WAWebNoop"),
          s = function (t) {
            (window.clearTimeout(d),
              window.clearTimeout(i),
              l(),
              n.removeEventListener("abort", u),
              a(t && !n.aborted));
          },
          u = function () {
            return s(!1);
          },
          c = function (t) {
            l();
            var e = (t + 1) * 1e3 - o("WATimeUtils").unixTimeMs();
            if (e <= 0) {
              s(!0);
              return;
            }
            i = window.setTimeout(function () {
              return s(!0);
            }, e);
          },
          d = window.setTimeout(function () {
            return s(!1);
          }, t);
        n.addEventListener("abort", u);
        var m = e.current().find(F);
        if (m != null) {
          var p;
          c((p = m.t) != null ? p : 0);
          return;
        }
        l = e.onAdd(function (e) {
          if (F(e)) {
            var t;
            c((t = e.t) != null ? t : 0);
          }
        });
      });
    }
    function N(e) {
      return e == null
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("group name", e)]);
    }
    async function M(e, t, n, r) {
      return t.readText() !== "" ||
        (t.fill(e, n), !(await t.waitForText(e, y, n)))
        ? "edited"
        : X(e)
          ? (await r(C, n))
            ? j(t, e, n)
            : n.aborted
              ? "edited"
              : "timeout"
          : "not_plain_text";
    }
    function w(e, t, n, r, o) {
      return e.existingGroupName == null ? P(t, r, o) : A(n, r, o);
    }
    function A(e, t, n) {
      return new Promise(function (r) {
        if (n.aborted) {
          r(!1);
          return;
        }
        var o,
          a = function (t) {
            (window.clearTimeout(s),
              window.clearTimeout(o),
              u(),
              n.removeEventListener("abort", i),
              r(t && !n.aborted));
          },
          i = function () {
            return a(!1);
          },
          l = function () {
            (window.clearTimeout(o),
              !e.isLoading() &&
                (o = window.setTimeout(function () {
                  e.isLoading() || a(!0);
                }, b)));
          },
          s = window.setTimeout(function () {
            return a(!1);
          }, t);
        n.addEventListener("abort", i);
        var u = e.onChange(l);
        l();
      });
    }
    function F(e) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.GP2 && e.subtype === "create"
      );
    }
    async function O(e, t, n, r) {
      r === void 0 && (r = Date.now());
      var a = !1,
        i = !1;
      try {
        if (W(e.phone)) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            "port",
            "edited",
          );
          return;
        }
        var l = await z(
          babelHelpers.extends({}, e, { transport: "port" }),
          null,
          r,
        );
        if (l === void 0) return;
        if (((a = !0), W(e.phone))) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            "port",
            "edited",
          );
          return;
        }
        (o("WAWebEmployeePendingActionStore").setPendingAction(
          babelHelpers.extends({}, e, {
            transport: "port",
            capturedAt: r,
            claimed: { source: l },
          }),
        ),
          n(e.phone, e.text),
          (i = !0));
      } catch (t) {
        (o("WAWebEmployeePendingActionStore").takePendingSendAction(e.nonce),
          Q("port", a ? "send_error" : "claim_error", t));
      } finally {
        (i || o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce), t(i));
      }
    }
    function B(e, t) {
      var n = { chatId: e, readText: t };
      return (
        (h = n),
        function () {
          h === n && (h = null);
        }
      );
    }
    function W(e) {
      var t = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
        o("WAWebWidFactory").createUserWidOrThrow(e + "@c.us"),
      );
      return t != null && q(t);
    }
    function q(e) {
      return U(e).text !== "";
    }
    function U(e) {
      var t,
        n,
        r = h;
      return r != null && r.chatId.equals(e.id)
        ? { text: r.readText(), isComposerOpen: !0 }
        : {
            text:
              (t = (n = e.draftMessage) == null ? void 0 : n.text) != null
                ? t
                : "",
            isComposerOpen: !1,
          };
    }
    function V(e, t) {
      return (
        e.claimed == null &&
        o("WAWebEmployeePendingDraftSnapshot").hadDraftBeforeLink(t)
      );
    }
    async function H(e, t, n) {
      (await Promise.resolve(),
        !(t.aborted || !n()) &&
          (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            p,
            e.transport,
            "edited",
          ),
          o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce)));
    }
    function G(e, t) {
      if (!e.isRegularUser()) return !1;
      var n = o("WAWebLidMigrationUtils").toPn(e);
      return n != null && !n.isLid() && n.user === t;
    }
    async function z(e, t, n) {
      var r,
        a = e.nonce,
        i = e.phone,
        l = e.text,
        s = e.transport;
      if (!X(l)) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          p,
          s,
          "not_plain_text",
        );
        return;
      }
      var u = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (u !== "open") {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(p, s, u);
        return;
      }
      if ((t == null ? void 0 : t.aborted) === !0) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          p,
          s,
          "edited",
        );
        return;
      }
      var c = {
          kind: "send",
          nonce: a,
          recipient: "+" + i,
          textSha256: await Z(l),
        },
        d =
          n != null
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(n)
            : null;
      if (d != null && d <= 0) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          p,
          s,
          "timeout",
        );
        return;
      }
      var m = await (d != null
        ? o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(c, d)
        : o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(c));
      if (!m.ok || m.kind !== "send") {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          p,
          s,
          m.ok
            ? "claim_error"
            : o("WAWebEmployeePendingActionUsage").toClaimFallbackReason(
                m.error,
              ),
        );
        return;
      }
      return (
        o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          p,
          s,
          "pending_action_claimed",
        ),
        (r = m.source) != null ? r : null
      );
    }
    function j(e, t, n) {
      return n.aborted ||
        !e.isChatActive() ||
        e.hasQuotedMsg() ||
        e.readText() !== t
        ? "edited"
        : null;
    }
    function K(e) {
      return e === "calendar"
        ? s._(/*BTDS*/ "")
        : e === "dialog" || e === "profile"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function Q(e, t, n) {
      (o("WALogger")
        .ERROR(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[employee_pending_actions] send failed",
            ])),
        )
        .catching(r("getErrorSafe")(n))
        .sendLogs("employee-pending-send-failed"),
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(p, e, t));
    }
    function X(e) {
      var t = Array.from(e);
      return (
        t.length > 0 &&
        t.length <= _ &&
        !t.some(Y) &&
        o("WAWebSlashCommandsInput").parseSlashCommandInput(
          e,
          o("WAWebSlashCommandsRegistry").SLASH_COMMANDS,
        ) == null
      );
    }
    function Y(e) {
      var t,
        n = (t = e.codePointAt(0)) != null ? t : 0,
        r = (n < 32 && n !== f && n !== g) || (n >= 127 && n <= 159),
        o = n >= 8234 && n <= 8238,
        a = n >= 8294 && n <= 8297;
      return r || o || a;
    }
    function J(e, t) {
      var n;
      return e.id.fromMe && e.local === !0 && ((n = e.t) != null ? n : 0) >= t;
    }
    async function Z(e) {
      var t = await window.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(e),
      );
      return Array.from(new Uint8Array(t), function (e) {
        return e.toString(16).padStart(2, "0");
      }).join("");
    }
    ((l.runPendingSend = S),
      (l.runGroupFirstMessage = L),
      (l.keepGroupMessageAsDraft = E),
      (l.shortenGroupName = T),
      (l.getDraftKeptText = D),
      (l.waitForCreatedCard = P),
      (l.waitForGroupReady = w),
      (l.waitForLoadedHistory = A),
      (l.runDeliveredSend = O),
      (l.registerActiveComposer = B),
      (l.hasDraftInChat = q),
      (l.refusesLinkSendOverDraft = V),
      (l.refuseLinkSendOverDraft = H),
      (l.isPendingSendChatId = G),
      (l.isComposerSend = J),
      (l.sha256Hex = Z));
  },
  226,
);
