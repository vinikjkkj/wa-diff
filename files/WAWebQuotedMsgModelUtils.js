__d(
  "WAWebQuotedMsgModelUtils",
  [
    "WALogger",
    "WAWebBatchedStatusIdUtils",
    "WAWebDBProcessReplyMsgs",
    "WAWebLidMigrationUtils",
    "WAWebMsgGetters",
    "WAWebMsgModelUtils",
    "WAWebStateUtils",
    "WAWebUserUtils",
    "WAWebWid",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      var t = c(e);
      return t ? o("WAWebMsgGetters").getIsSentByMe(t.unsafe()) : !1;
    }
    function c(e) {
      return d(e, o("WAWebStateUtils").unproxy(e).quotedMsg);
    }
    function d(t, n) {
      var r = o("WAWebStateUtils").unproxy(t);
      if (r.quotedMsgKey == null) {
        try {
          var a = o("WAWebDBProcessReplyMsgs").createQuotedMsgKey(r);
          a !== "missing-stanza-id" && (r.quotedMsgKey = a);
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to create quoted msg key",
                ])),
            )
            .sendLogs("qmk-fail");
        }
        if (r.quotedMsgKey == null) return null;
      }
      if (!n && !r.paymentRequestMessageKey) return null;
      var i = r.getCollection(),
        l = r.quotedMsgKey;
      if (l) {
        var s = i.get(l);
        if (s) return s.safe();
        var u = o("WAWebLidMigrationUtils").getAlternateMsgKey(l);
        if (u) {
          var c = i.get(u);
          if (c) return c.safe();
        }
      }
      var d;
      return (
        n ? (d = p(r, n)) : r.paymentRequestMessageKey && (d = _(r)),
        d == null
          ? null
          : ((r.quotedMsgKey = d.id),
            (d.ephemeralDuration = null),
            i.add(d.unsafe()),
            d)
      );
    }
    function m(e) {
      return e.fromQuotedMsg === !0 && e.getMsgChunk() == null;
    }
    function p(e, t) {
      var n;
      t === void 0 && (t = e.quotedMsg);
      var a = y(e),
        i = e.quotedStanzaID,
        l = e.quotedRemoteJid ? e.quotedRemoteJid : e.id.remote,
        s = o("WAWebUserUtils").getMeLidUserOrThrow();
      if (!a || r("isStringNullOrEmpty")(i)) return null;
      var u = o("WAWebUserUtils").isMeAccount(a),
        c = u ? "out" : "in",
        d = {
          id:
            i != null && r("WAWebWid").isStatus(l)
              ? o("WAWebBatchedStatusIdUtils").normalizeStatusStanzaId(i)
              : i,
          from: u ? s : l,
          to: u ? l : s,
          self: c,
          author: a,
          remote: l,
        },
        m = r("WAWebWid").isGroup(d.from) || r("WAWebWid").isGroup(d.to);
      ((m || r("WAWebWid").isStatus(l)) && (d.participant = a),
        Object.assign(d, t));
      var p =
        (n = o("WAWebMsgModelUtils").createQuotedMsg(d)) != null ? n : void 0;
      return p == null
        ? null
        : (e.selectedCarouselCardIndex != null &&
            ((p.interactiveHeader = void 0), (p.isCarouselCard = !1)),
          p.safe());
    }
    function _(e) {
      var t,
        n,
        r = y(e),
        a =
          (t = e.paymentRequestMessageKey) != null && t.remote
            ? e.paymentRequestMessageKey.remote
            : e.id.remote,
        i = o("WAWebUserUtils").getMeLidUserOrThrow();
      if (!e.paymentRequestMessageKey || !r) return null;
      var l = e.paymentRequestMessageKey.fromMe,
        s = l ? "out" : "in",
        u =
          e.paymentRequestMessageKey.self != null
            ? e.paymentRequestMessageKey.self
            : s,
        c =
          e.paymentRequestMessageKey.participant || e.paymentMessageReceiverJid,
        d = e.paymentRequestMessageKey.id,
        m = {
          id: d,
          from: l ? i : a,
          to: l ? a : i,
          self: u,
          participant: c,
          author: c,
          remote: a,
          amount1000: e.paymentAmount1000,
          currency: e.paymentCurrency,
          receiverJid: o("WAWebMsgGetters").getSender(e),
          type: e.type,
          subtype: "request",
        };
      return (n = o("WAWebMsgModelUtils").createQuotedMsg(m)) == null
        ? void 0
        : n.safe();
    }
    function f(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      return t.quotedMsg == null ? t.quotedRemoteJid : null;
    }
    function g(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      return t.quotedMsg == null ? t.quotedGroupSubject : null;
    }
    function h(e) {
      var t = o("WAWebStateUtils").unproxy(e);
      return t.quotedMsg == null ? t.quotedParentGroupJid : null;
    }
    var y = function (t) {
      return (
        t.quotedParticipant == null &&
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "null quotedParticipant in quotedMsg",
                ])),
            )
            .sendLogs("null-quoted-participant"),
        t.quotedParticipant
      );
    };
    ((l.isMyQuotedMsg = u),
      (l.getQuotedMsgObj = c),
      (l.getQuotedMsgObjFor = d),
      (l.isQuotePreview = m),
      (l.createQuotedMsgObj = p),
      (l.getQuotedMsgAdminGroupJid = f),
      (l.getQuotedMsgAdminGroupSubject = g),
      (l.getQuotedMsgAdminParentGroupJid = h));
  },
  98,
);
