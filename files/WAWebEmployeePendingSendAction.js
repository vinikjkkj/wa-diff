__d(
  "WAWebEmployeePendingSendAction",
  [
    "fbt",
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
    "WAWebWidFactory",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = "dialog_send",
      m = 4096,
      p = 9,
      _ = 10,
      f = null,
      g = 1e4,
      h = 1e4;
    async function y(e, t, n, r) {
      r === void 0 && (r = o("WAWebBoolFunc").returnTrue);
      var a = !1;
      try {
        await C(e, t, n, function () {
          return ((a = r()), a);
        });
      } finally {
        a && o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce);
      }
    }
    async function C(e, t, n, r) {
      var a = e.text,
        i = e.transport,
        l = e.claimed != null;
      try {
        var s = await t.waitForText(a, g, n);
        if (n.aborted || !r()) return;
        if (!s) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            i,
            "edited",
          );
          return;
        }
        var u = e.claimed != null ? e.claimed.source : await $(e, n);
        if (u === void 0) return;
        l = !0;
        var m = P(t, a, n);
        if (m != null) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            i,
            m,
          );
          return;
        }
        if (!(await t.send(a))) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            i,
            "send_error",
          );
          return;
        }
        (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          d,
          i,
          "pending_action_done",
        ),
          o("WAWebToastManager").ToastManager.open(
            c.jsx(o("WAWebToast.react").Toast, { msg: N(u) }),
          ));
      } catch (e) {
        M(i, l ? "send_error" : "claim_error", e);
      }
    }
    async function b(e, t, n, r, a) {
      var i = e.text,
        l = e.transport,
        u = !1;
      try {
        if ((await Promise.resolve(), n.aborted || !r())) return;
        u = !0;
        var m = await S(i, t, n, a);
        if (m != null) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            l,
            m,
          );
          return;
        }
        if (!(await t.send(i))) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            l,
            "send_error",
          );
          return;
        }
        (o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          d,
          l,
          "pending_action_done",
        ),
          o("WAWebToastManager").ToastManager.open(
            c.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ));
      } catch (e) {
        M(l, "send_error", e);
      } finally {
        u && o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce);
      }
    }
    function v(e, t, n) {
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
        var m = e.current().find(R);
        if (m != null) {
          var p;
          c((p = m.t) != null ? p : 0);
          return;
        }
        l = e.onAdd(function (e) {
          if (R(e)) {
            var t;
            c((t = e.t) != null ? t : 0);
          }
        });
      });
    }
    async function S(e, t, n, r) {
      return t.readText() !== "" ||
        (t.fill(e, n), !(await t.waitForText(e, g, n)))
        ? "edited"
        : w(e)
          ? (await r(h, n))
            ? P(t, e, n)
            : n.aborted
              ? "edited"
              : "timeout"
          : "not_plain_text";
    }
    function R(e) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.GP2 && e.subtype === "create"
      );
    }
    async function L(e, t, n) {
      var r = Date.now(),
        a = !1,
        i = !1;
      try {
        if (k(e.phone)) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            "port",
            "edited",
          );
          return;
        }
        var l = await $(
          babelHelpers.extends({}, e, { transport: "port" }),
          null,
          r,
        );
        if (l === void 0) return;
        if (((a = !0), k(e.phone))) {
          o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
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
          M("port", a ? "send_error" : "claim_error", t));
      } finally {
        (i || o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce), t(i));
      }
    }
    function E(e, t) {
      var n = { chatId: e, readText: t };
      return (
        (f = n),
        function () {
          f === n && (f = null);
        }
      );
    }
    function k(e) {
      var t = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(
        o("WAWebWidFactory").createUserWidOrThrow(e + "@c.us"),
      );
      return t != null && I(t);
    }
    function I(e) {
      var t,
        n,
        r = f;
      return r != null && r.chatId.equals(e.id)
        ? r.readText() !== ""
        : ((t = (n = e.draftMessage) == null ? void 0 : n.text) != null
            ? t
            : "") !== "";
    }
    function T(e, t) {
      return (
        e.claimed == null &&
        o("WAWebEmployeePendingDraftSnapshot").hadDraftBeforeLink(t)
      );
    }
    async function D(e, t, n) {
      (await Promise.resolve(),
        !(t.aborted || !n()) &&
          (o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
            d,
            e.transport,
            "edited",
          ),
          o("WAWebEmployeePendingActionBusy").releaseTab(e.nonce)));
    }
    function x(e, t) {
      if (!e.isRegularUser()) return !1;
      var n = o("WAWebLidMigrationUtils").toPn(e);
      return n != null && !n.isLid() && n.user === t;
    }
    async function $(e, t, n) {
      var r,
        a = e.nonce,
        i = e.phone,
        l = e.text,
        s = e.transport;
      if (!w(l)) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          d,
          s,
          "not_plain_text",
        );
        return;
      }
      var u = await o(
        "WAWebEmployeePendingActionGate",
      ).checkPendingActionGate();
      if (u !== "open") {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(d, s, u);
        return;
      }
      if ((t == null ? void 0 : t.aborted) === !0) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          d,
          s,
          "edited",
        );
        return;
      }
      var c = {
          kind: "send",
          nonce: a,
          recipient: "+" + i,
          textSha256: await O(l),
        },
        m =
          n != null
            ? o("WAWebEmployeePendingActionStore").getDeliveredTimeLeft(n)
            : null;
      if (m != null && m <= 0) {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          d,
          s,
          "timeout",
        );
        return;
      }
      var p = await (m != null
        ? o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(c, m)
        : o(
            "WAWebEmployeeCommandExtensionTransport",
          ).claimPendingActionInExtension(c));
      if (!p.ok || p.kind !== "send") {
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(
          d,
          s,
          p.ok
            ? "claim_error"
            : o("WAWebEmployeePendingActionUsage").toClaimFallbackReason(
                p.error,
              ),
        );
        return;
      }
      return (
        o("WAWebEmployeePendingActionUsage").logPendingActionUsage(
          d,
          s,
          "pending_action_claimed",
        ),
        (r = p.source) != null ? r : null
      );
    }
    function P(e, t, n) {
      return n.aborted ||
        !e.isChatActive() ||
        e.hasQuotedMsg() ||
        e.readText() !== t
        ? "edited"
        : null;
    }
    function N(e) {
      return e === "calendar"
        ? s._(/*BTDS*/ "")
        : e === "dialog" || e === "profile"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    function M(t, n, a) {
      (o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[employee_pending_actions] send failed",
            ])),
        )
        .catching(r("getErrorSafe")(a))
        .sendLogs("employee-pending-send-failed"),
        o("WAWebEmployeePendingActionUsage").logPendingActionFallback(d, t, n));
    }
    function w(e) {
      var t = Array.from(e);
      return (
        t.length > 0 &&
        t.length <= m &&
        !t.some(A) &&
        o("WAWebSlashCommandsInput").parseSlashCommandInput(
          e,
          o("WAWebSlashCommandsRegistry").SLASH_COMMANDS,
        ) == null
      );
    }
    function A(e) {
      var t,
        n = (t = e.codePointAt(0)) != null ? t : 0,
        r = (n < 32 && n !== p && n !== _) || (n >= 127 && n <= 159),
        o = n >= 8234 && n <= 8238,
        a = n >= 8294 && n <= 8297;
      return r || o || a;
    }
    function F(e, t) {
      var n;
      return e.id.fromMe && e.local === !0 && ((n = e.t) != null ? n : 0) >= t;
    }
    async function O(e) {
      var t = await window.crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(e),
      );
      return Array.from(new Uint8Array(t), function (e) {
        return e.toString(16).padStart(2, "0");
      }).join("");
    }
    ((l.runPendingSend = y),
      (l.runGroupFirstMessage = b),
      (l.waitForCreatedCard = v),
      (l.runDeliveredSend = L),
      (l.registerActiveComposer = E),
      (l.hasDraftInChat = I),
      (l.refusesLinkSendOverDraft = T),
      (l.refuseLinkSendOverDraft = D),
      (l.isPendingSendChatId = x),
      (l.isComposerSend = F),
      (l.sha256Hex = O));
  },
  226,
);
