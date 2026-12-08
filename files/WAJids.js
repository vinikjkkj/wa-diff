__d(
  "WAJids",
  ["WAAssertUnreachable", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0,
      s = "@me",
      u = "@system",
      c = "status@broadcast",
      d = "highlight@broadcast",
      m = "0@s.whatsapp.net",
      p = "call",
      _ = "@g.us",
      f = /^([1-9][0-9]{0,19}|(?!10)[1-9][0-9]{4,19}-[1-9][0-9]{9})@g.us$/,
      g = "@call",
      h = "@msgr",
      y = "msgr",
      C = "@interop",
      b = "interop",
      v = /^([1-9][0-9]{0,2}-[1-9][0-9]{0,14}(:[0])?)@interop$/,
      S = /^([1-9][0-9]{0,2}-[1-9][0-9]{0,14}(:[0])?)@interop$/,
      R = /^([1-9][0-9]{0,19}(:[1-9][0-9]{0,2})?)@msgr$/,
      L = /^([1-9][0-9]{0,19})@msgr$/,
      E = /^([1-9][0-9]{0,19})(:0)?@msgr$/,
      k = "@s.whatsapp.net",
      I = "s.whatsapp.net",
      T = "@s.whatsapp.net",
      D = "s.whatsapp.net",
      x = "lid",
      $ = "@newsletter",
      P = /^([1-9][0-9]{0,19})@newsletter$/,
      N =
        /^(0|((?!10)[1-9][0-9]{4,19}(\.[0-9]{1,2})?(:[0-9]{1,2})))@s.whatsapp.net$/,
      M = /^(0|((?!10)[1-9][0-9]{4,19})(\.[0-9]{1,2})?)@s.whatsapp.net$/,
      w = "@lid",
      A = "lid",
      F = /^([1-9][0-9]{0,14})@lid$/,
      O = /^([1-9][0-9]{0,14}(:[0-9]{1,2})?)@lid$/,
      B = "@broadcast",
      W = /^(status|location|[1-9][0-9]{0,19})@broadcast$/,
      q = /^([0-9a-fA-F]{18,32})@call$/,
      U = "@hosted",
      V = "hosted",
      H = /^(((?!10)[1-9][0-9]{4,19})):99@hosted$/,
      G = "@hosted.lid",
      z = "hosted.lid",
      j = /^([1-9][0-9]{0,14}):99@hosted.lid$/,
      K = "@bot",
      Q = /^[1-9][0-9]{0,19}(:0)?@bot$/,
      X = "16505361212" + T,
      Y = /([0-9a-zA-Z-:]+)@(g\.us|call|s\.whatsapp\.net|broadcast|msgr|lid)/g;
    function J(e) {
      return "" + e + T;
    }
    function Z(e) {
      return "" + e + w;
    }
    function ee(e) {
      return "" + e + h;
    }
    function te(e) {
      return e.endsWith(_) ? e : "" + e + _;
    }
    function ne(e) {
      return e.endsWith($) ? e : "" + e + $;
    }
    function re(e) {
      return e.endsWith(U) ? e : "" + e + U;
    }
    function oe(e) {
      return e.endsWith(G) ? e : "" + e + G;
    }
    function ae() {
      return _;
    }
    function ie(e) {
      if (e.endsWith(T)) return e.slice(0, -T.length);
      if (e.endsWith(h)) return e.slice(0, -h.length);
      if (e.endsWith(C)) return e.slice(0, -C.length);
      if (e.endsWith(w)) return e.slice(0, -w.length);
      if (e.endsWith(K)) return e.slice(0, -K.length);
      throw r("err")('userIdFromJid called with non-user jid "' + e + '"');
    }
    function le(e, t) {
      return ie(e) + ":" + t + T;
    }
    function se(e, t) {
      return ie(e) + ":" + t + h;
    }
    function ue(e, t) {
      return ke(e) + ":" + t + w;
    }
    function ce(e, t) {
      return ie(e) + ":" + t + vt(e);
    }
    function de(e) {
      var t = "" + e + B;
      if (t === d)
        throw r("err")(
          "toBroadcastJid: expected a broadcast jid, not a highlight jid",
        );
      return t;
    }
    function me(e) {
      return e.split("@")[0];
    }
    function pe(e) {
      return e.split("@")[0];
    }
    function _e(e) {
      var t = e.split("@")[0],
        n = t.split(":"),
        r = n[0],
        o = n[1],
        a = parseInt(o, 10);
      return { userId: r, deviceID: a };
    }
    function fe(e) {
      var t = _e(e);
      return t.deviceID;
    }
    function ge(e, t) {
      return e === s || e === u ? t : me(e);
    }
    function he(e) {
      return e === s || e === u ? null : e;
    }
    function ye(e) {
      return e === s || e === u || !e.endsWith(T) ? null : e;
    }
    function Ce(e) {
      if (!e.endsWith(T))
        throw r("err")(
          'phoneNumberFromJid called with non-user jid "' + e + '"',
        );
      return e.slice(0, -T.length);
    }
    function be(e) {
      if (e.endsWith(T)) return Ce(e);
      if (e.endsWith(w)) return ke(e);
      throw r("err")(
        'lidOrPhoneFromUserJid called with non phone or lid jid "' + e + '"',
      );
    }
    function ve(e) {
      return e.endsWith(T) || e.endsWith(C) || e.endsWith(h) || e.endsWith(w)
        ? e
        : null;
    }
    function Se(e) {
      return e.endsWith(T) ? e : null;
    }
    function Re(e) {
      return e === c ? null : e;
    }
    function Le(e) {
      return e === c ? null : e;
    }
    function Ee(e) {
      return e === c ? c : null;
    }
    function ke(e) {
      if (!e.endsWith(w))
        throw r("err")(
          'lidFromLidUserJid called with non-LidUserJid "' + e + '"',
        );
      return e.slice(0, -w.length);
    }
    function Ie(e) {
      var t = e.split("@"),
        n = t[0],
        r = t[1];
      return (
        (n = n.split(":")[0]),
        (n = n.split(".")[0]),
        r === V && (r = D),
        r === z && (r = x),
        n + "@" + r
      );
    }
    function Te(e) {
      return Ie(e);
    }
    function De(e) {
      return Ie(e);
    }
    function xe(e) {
      return e.jidType === "phoneDevice" ||
        e.jidType === "interopDevice" ||
        e.jidType === "lidDevice" ||
        e.jidType === "msgrDevice"
        ? e.deviceJid
        : e.jidType === "lidUser" ||
            e.jidType === "interopUser" ||
            e.jidType === "msgrUser" ||
            e.jidType === "phoneUser"
          ? e.userJid
          : e.jidType === "group"
            ? e.groupJid
            : e.jidType === "status"
              ? e.statusJid
              : e.jidType === "highlight"
                ? e.highlightJid
                : e.jidType === "call"
                  ? e.callJid
                  : e.jidType === "newsletter"
                    ? e.newsletterJid
                    : e.jidType === "hosted"
                      ? e.hostedDeviceJid
                      : e.jidType === "hostedLid"
                        ? e.hostedLidDeviceJid
                        : e.jidType === "bot"
                          ? e.botJid
                          : (e.jidType, e.broadcastJid);
    }
    function $e(t) {
      return ie(t) + ":" + e + T;
    }
    function Pe(t) {
      return ie(t) + ":" + e + h;
    }
    function Ne(t) {
      return ue(t, e);
    }
    function Me(t) {
      return fe(t) === e;
    }
    function we(e) {
      return e;
    }
    function Ae(e) {
      return e;
    }
    function Fe(e) {
      var t = e.split("@"),
        n = t[0],
        r = t[1],
        o = n.split(":"),
        a = o[0],
        i = o[1],
        l = a.split("."),
        s = l[0],
        u = l[1];
      return { user: s, device: i, agent: u, server: r };
    }
    function Oe(e) {
      var t = Fe(e),
        n = t.agent,
        r = n === void 0 ? "0" : n,
        o = t.device,
        a = o === void 0 ? "0" : o,
        i = t.server,
        l = t.user;
      return l + "." + r + ":" + a + "@" + i;
    }
    function Be(e) {
      switch (e.jidType) {
        case "interopUser":
          return e.userJid;
        case "lidUser":
          return e.userJid;
        case "msgrUser":
          return e.userJid;
        case "phoneUser":
          return e.userJid;
        case "group":
          return e.groupJid;
        case "status":
          return e.statusJid;
        case "highlight":
          return e.highlightJid;
        case "interopDevice":
          return e.deviceJid;
        case "lidDevice":
          return e.deviceJid;
        case "msgrDevice":
          return e.deviceJid;
        case "phoneDevice":
          return e.deviceJid;
        case "broadcast":
          return e.broadcastJid;
        case "call":
          return e.callJid;
        case "newsletter":
          return e.newsletterJid;
        case "hosted":
          return e.hostedDeviceJid;
        case "hostedLid":
          return e.hostedLidDeviceJid;
        case "bot":
          return e.botJid;
        default:
          return r("WAAssertUnreachable")(e.jidType);
      }
    }
    function We(e) {
      if (e === p) return { jidType: "call", callJid: p };
      if (e === d) return { jidType: "highlight", highlightJid: d };
      if (e === c) return { jidType: "status", statusJid: c };
      if (M.test(e)) return { jidType: "phoneUser", userJid: e };
      if (S.test(e)) return { jidType: "interopUser", userJid: e };
      if (L.test(e)) return { jidType: "msgrUser", userJid: e };
      if (E.test(e)) {
        var t = e.substr(0, e.indexOf(":"));
        return { jidType: "msgrUser", userJid: ee(t) };
      } else
        return N.test(e)
          ? { jidType: "phoneDevice", deviceJid: e }
          : v.test(e)
            ? { jidType: "interopDevice", deviceJid: e }
            : R.test(e)
              ? { jidType: "msgrDevice", deviceJid: e }
              : f.test(e)
                ? { jidType: "group", groupJid: e.endsWith(_) ? e : "" + e + _ }
                : W.test(e)
                  ? { jidType: "broadcast", broadcastJid: e }
                  : q.test(e)
                    ? { jidType: "call", callJid: e }
                    : F.test(e)
                      ? { jidType: "lidUser", userJid: e }
                      : O.test(e)
                        ? { jidType: "lidDevice", deviceJid: e }
                        : P.test(e)
                          ? { jidType: "newsletter", newsletterJid: e }
                          : H.test(e)
                            ? { jidType: "hosted", hostedDeviceJid: e }
                            : j.test(e)
                              ? { jidType: "hostedLid", hostedLidDeviceJid: e }
                              : Q.test(e)
                                ? { jidType: "bot", botJid: e }
                                : { jidType: "unknown" };
    }
    function qe(e) {
      return e === "status@broadcast" ? e : null;
    }
    function Ue(e) {
      return e === d ? d : null;
    }
    function Ve(e) {
      if (M.test(e) || S.test(e) || L.test(e) || F.test(e) || Q.test(e))
        return e;
      if (E.test(e)) {
        var t = e.substr(0, e.indexOf(":"));
        return ee(t);
      } else return null;
    }
    function He(e) {
      return F.test(e) ? e : null;
    }
    function Ge(e) {
      return W.test(e) ? e : null;
    }
    function ze(e) {
      return N.test(e) ||
        R.test(e) ||
        v.test(e) ||
        O.test(e) ||
        H.test(e) ||
        j.test(e)
        ? e
        : M.test(e)
          ? St(e)
          : Q.test(e)
            ? Rt(e)
            : null;
    }
    function je(e) {
      return v.test(e) ? e : null;
    }
    function Ke(e) {
      return f.test(e) ? e : null;
    }
    function Qe(e) {
      return qe(e) || Ke(e) || Ge(e) ? e : null;
    }
    function Xe(e) {
      return q.test(e) ? e : null;
    }
    function Ye(e) {
      return e === "s.whatsapp.net" || e === "g.us" || e === "call" ? e : null;
    }
    function Je(e) {
      return Ve(e) || Ke(e);
    }
    function Ze(e) {
      return P.test(e) ? e : null;
    }
    function et(e) {
      return H.test(e) ? e : null;
    }
    function tt(e) {
      return j.test(e) ? e : null;
    }
    function nt(e) {
      return ve(e) == null ? e : null;
    }
    function rt(e) {
      var t = Fe(e),
        n = t.device,
        r = n === void 0 ? "0" : n,
        o = t.server,
        a = t.user;
      return a + ":" + r + "@" + o;
    }
    function ot(e) {
      if (e.endsWith(_)) return e.slice(0, -_.length);
      throw r("err")('groupId called with non-group jid "' + e + '"');
    }
    function at(e) {
      var t = We(e);
      return t.jidType === "unknown"
        ? e
        : t.jidType === "status"
          ? t.statusJid
          : (t.jidType,
            Be(t).replace(/^([^@]*)([^@][^@][^@][^@])@(.*)$/, "...$2@$3"));
    }
    function it(e) {
      return e.includes("@") ? e.replace(Y, at) : e;
    }
    function lt(e) {
      return e.endsWith(_) ? e : null;
    }
    function st(e, t) {
      if (e.endsWith(T)) return t.phoneUser(e);
      if (e.endsWith(h)) return t.msgrUser(e);
      if (e.endsWith(C)) return t.interopUser(e);
      if (e.endsWith(w)) return t.lidUser(e);
      if (lt(e) != null) return t.group(e);
      throw r("err")("Can not switch on chat jid " + e);
    }
    function ut(e, t) {
      if (e.endsWith(h)) return t.user(e);
      if (lt(e) != null) return t.group(e);
      throw r("err")("Can not switch on chat jid " + e);
    }
    function ct(e, t) {
      if (e.endsWith(T)) return t.user(e);
      if (lt(e) != null) return t.group(e);
      throw r("err")("Can not switch on chat jid " + e);
    }
    function dt(e, t) {
      return st(e, {
        lidUser: function (n) {
          return t.user(n);
        },
        interopUser: function (n) {
          return t.user(n);
        },
        msgrUser: function (n) {
          return t.user(n);
        },
        phoneUser: function (n) {
          return t.user(n);
        },
        group: function (n) {
          return t.group(n);
        },
      });
    }
    function mt(e, t) {
      return e === c ? t.status() : ct(e, { user: t.user, group: t.group });
    }
    function pt(e, t) {
      return e === c
        ? t.status()
        : st(e, {
            interopUser: t.interopUser,
            phoneUser: t.phoneUser,
            msgrUser: t.msgrUser,
            lidUser: t.lidUser,
            group: t.group,
          });
    }
    function _t(e, t) {
      return e === c
        ? t.multicast(c)
        : ct(e, { user: t.user, group: t.multicast });
    }
    function ft(e) {
      return e.endsWith(w);
    }
    function gt(e) {
      return e === "@me";
    }
    function ht(e) {
      return e === "@system";
    }
    function yt() {
      return h;
    }
    function Ct() {
      return T;
    }
    function bt() {
      return k;
    }
    function vt(e) {
      if (e.endsWith(T)) return T;
      if (e.endsWith(h)) return h;
      if (e.endsWith(w)) return w;
      if (e.endsWith(K)) return K;
      throw r("err")('userDomainFromJid called with non-user jid "' + e + '"');
    }
    function St(t) {
      return ie(t) + ":" + e + vt(t);
    }
    function Rt(e) {
      return "" + ie(e) + vt(e);
    }
    function Lt(e) {
      var t = e.platform,
        n = t === "msgr" ? h : T;
      function r(e) {
        return "" + e + n;
      }
      function o() {
        return n;
      }
      return { toUserJid: r, getUserDomain: o };
    }
    function Et(e) {
      return e;
    }
    function kt(e) {
      return e;
    }
    function It(e) {
      return e;
    }
    function Tt(e) {
      return e;
    }
    function Dt(e) {
      return e;
    }
    function xt(e) {
      return e;
    }
    function $t(e) {
      return e;
    }
    function Pt(e) {
      return e;
    }
    function Nt(e) {
      return e;
    }
    function Mt(e) {
      return e;
    }
    function wt(e) {
      return e;
    }
    function At(e) {
      return e;
    }
    function Ft(e) {
      return e;
    }
    function Ot(e) {
      return e;
    }
    function Bt(e) {
      return e;
    }
    function Wt(e) {
      return e;
    }
    function qt(e) {
      return st(e, {
        group: function (t) {
          return ot(t);
        },
        lidUser: function (t) {
          return ie(t);
        },
        interopUser: function (t) {
          return ie(t);
        },
        phoneUser: function (t) {
          return ie(t);
        },
        msgrUser: function (t) {
          return ie(t);
        },
      });
    }
    function Ut() {
      return g;
    }
    ((l.DEFAULT_DEVICE_ID = e),
      (l.AUTHOR_ME = s),
      (l.AUTHOR_SYSTEM = u),
      (l.STATUS_JID = c),
      (l.HIGHLIGHT_JID = d),
      (l.PSA_JID = m),
      (l.CALL_LINK_JID = p),
      (l.MSGR_USER_DOMAIN = h),
      (l.MSGR_USER_JID_SUFFIX = y),
      (l.INTEROP_DOMAIN = C),
      (l.INTEROP_USER_JID_SUFFIX = b),
      (l.WA_SERVER_JID_SUFFIX = I),
      (l.WA_USER_DOMAIN = T),
      (l.WA_USER_JID_SUFFIX = D),
      (l.WA_LID_SUFFIX = x),
      (l.WA_NEWSLETTER_JID_DOMAIN = $),
      (l.LID_DOMAIN = w),
      (l.LID_SUFFIX = A),
      (l.HOSTED_DOMAIN = U),
      (l.HOSTED_SUFFIX = V),
      (l.HOSTED_LID_DOMAIN = G),
      (l.HOSTED_LID_SUFFIX = z),
      (l.BOT_DOMAIN = K),
      (l.SURVEY_USER_JID = X),
      (l.toPhoneUserJid = J),
      (l.toLidUserJid = Z),
      (l.toMsgrUserJid = ee),
      (l.toGroupJid = te),
      (l.toNewsletterJid = ne),
      (l.toHostedDeviceJid = re),
      (l.toHostedLidDeviceJid = oe),
      (l.getGroupDomain = ae),
      (l.userIdFromJid = ie),
      (l.toPhoneDeviceJid = le),
      (l.toMsgrDeviceJid = se),
      (l.toLidDeviceJid = ue),
      (l.toDeviceJid = ce),
      (l.toBroadcastJid = de),
      (l.extractUserId = me),
      (l.extractChatId__DANGEROUS = pe),
      (l.extractDeviceIDParts = _e),
      (l.extractDeviceId = fe),
      (l.authorToUserId = ge),
      (l.authorAsUserJid = he),
      (l.authorAsPhoneUserJid = ye),
      (l.phoneNumberFromJid = Ce),
      (l.lidOrPhoneFromUserJid = be),
      (l.interpretAsUserJid = ve),
      (l.interpretAsPhoneUserJid = Se),
      (l.asChatJid = Re),
      (l.asPhoneChatJid = Le),
      (l.asStatusJid = Ee),
      (l.lidFromLidUserJid = ke),
      (l.extractUserJid = Ie),
      (l.extractPhoneUserJid = Te),
      (l.extractLidUserJid = De),
      (l.extractJidFromJidWithType = xe),
      (l.defaultPhoneDeviceJidForUser = $e),
      (l.defaultMsgrDeviceJidForUser = Pe),
      (l.defaultLidDeviceJidForLidUserJid = Ne),
      (l.isPrimaryDevice = Me),
      (l.interpretAsDeviceId = we),
      (l.interpretAsNumber = Ae),
      (l.parseJidParts = Fe),
      (l.fullFormDeviceJidString = Oe),
      (l.extractFromJid = Be),
      (l.interpretAndValidateJid = We),
      (l.validateStatusJid = qe),
      (l.validateHighlightJid = Ue),
      (l.validateUserJid = Ve),
      (l.validateLidUserJid = He),
      (l.validateBroadcastJid = Ge),
      (l.validateDeviceJid = ze),
      (l.validateInteropDeviceJid = je),
      (l.validateGroupJid = Ke),
      (l.validateMulticastJid = Qe),
      (l.validateCallJid = Xe),
      (l.validateDomainJid = Ye),
      (l.validateChatJid = Je),
      (l.validateNewsletterJid = Ze),
      (l.validateHostedDeviceJid = et),
      (l.validateHostedLidDeviceJid = tt),
      (l.asMulticastJid = nt),
      (l.stripAgentIdFromPhoneDeviceJid = rt),
      (l.groupIdFromJid = ot),
      (l.sanitizeJidForLogging = at),
      (l.maybeSanitizeLogLineText = it),
      (l.interpretAsGroupJid = lt),
      (l.switchOnChatJidType = st),
      (l.switchOnMsgrChatJidType = ut),
      (l.switchOnPhoneChatJidType = ct),
      (l.switchOnUserChatJidType = dt),
      (l.switchOnPhoneJidType = mt),
      (l.switchOnJidType = pt),
      (l.switchOnMulticastJidType = _t),
      (l.isLidUser = ft),
      (l.isAuthorMe = gt),
      (l.isAuthorSystem = ht),
      (l.getMsgrUserDomain = yt),
      (l.getWhatsappUserDomain = Ct),
      (l.getServerDomain = bt),
      (l.defaultDeviceJidForUser = St),
      (l.defaultDeviceJidForBot = Rt),
      (l.createJidUtils = Lt),
      (l.unsafeCoerceToChatJid = Et),
      (l.unsafeCoerceToDeviceJid = kt),
      (l.unsafeCoerceToPhoneDeviceJid = It),
      (l.unsafeCoerceToMsgrDeviceJid = Tt),
      (l.unsafeCoerceToInteropDeviceJid = Dt),
      (l.unsafeCoerceToLidDeviceJid = xt),
      (l.unsafeCoerceToUserJid = $t),
      (l.unsafeCoerceToLidUserJid = Pt),
      (l.unsafeCoerceToPhoneUserJid = Nt),
      (l.unsafeCoerceToInteropUserJid = Mt),
      (l.unsafeCoerceToMsgrUserJid = wt),
      (l.unsafeCoerceToGroupJid = At),
      (l.unsafeCoerceToDeviceId = Ft),
      (l.unsafeCoerceToNewsletterJid = Ot),
      (l.unsafeCoerceToHostedDeviceJid = Bt),
      (l.unsafeCoerceToHostedLidDeviceJid = Wt),
      (l.threadIdForChatJid = qt),
      (l.getGroupCallDomain = Ut));
  },
  98,
);
