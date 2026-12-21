__d(
  "WAWebContactsAndGroupsSampleJoinRequests",
  [
    "WATimeUtils",
    "WAWebContactsAndGroupsSampleData",
    "WAWebEventEmitter",
    "WAWebFrontendChatGetters",
    "WAWebGroupMembershipApprovalRequestModel",
    "WAWebRequestMethodType",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3,
      s = 8,
      u = "Which neighbourhood?",
      c = ["Oak Hollow", "Maple Street"],
      d = new (r("WAWebEventEmitter"))(),
      m = new WeakSet(),
      p = new Set(),
      _ = [],
      f = [],
      g = null;
    function h(e) {
      var t = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (
        (_.length === 0 ||
          g !== t ||
          _.some(function (t) {
            return !e.includes(t.chat);
          })) &&
          (g !== t && (p = new Set()), (_ = L(e)), (f = S()), (g = t)),
        f
      );
    }
    function y(e) {
      return m.has(e);
    }
    function C(e) {
      (_.filter(function (t) {
        return e.includes(t.request);
      }).forEach(function (e) {
        return p.add(R(e));
      }),
        (f = S()),
        d.trigger("change"),
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast());
    }
    function b(e, t, n) {
      if (e.some(y)) {
        (C(e), n(e.length, 0, null));
        return;
      }
      t();
    }
    function v(e, t) {
      if (e.some(y)) {
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast();
        return;
      }
      t();
    }
    function S() {
      return _.filter(function (e) {
        return !p.has(R(e));
      });
    }
    function R(e) {
      var t = e.chat,
        n = e.request;
      return t.id.toString() + ":" + n.id.toString();
    }
    function L(e) {
      var t = E(e),
        n = o("WAWebContactsAndGroupsSampleData")
          .getSampleContacts()
          .slice(0, s);
      if (t.length === 0 || n.length === 0) return [];
      var a = o("WATimeUtils").unixTime(),
        i = [].concat(
          n.map(function (e) {
            return [t[0], e];
          }),
          t.slice(1).map(function (e, t) {
            return [e, n[t % n.length]];
          }),
        );
      return i.map(function (e, t) {
        var n,
          l = e[0],
          s = e[1],
          d = t % 2 === 1 ? i[(t + 1) % i.length][1] : null,
          p = new (r("WAWebGroupMembershipApprovalRequestModel"))({
            addedBy:
              (n = d == null ? void 0 : d.id) != null
                ? n
                : o("WAWebUserUtils").getMeUserOrThrow(),
            id: s.id,
            requestMethod:
              d != null
                ? o("WAWebRequestMethodType").RequestMethod.NonAdminAdd
                : o("WAWebRequestMethodType").RequestMethod.InviteLink,
            t: a - (t + 1) * o("WATimeUtils").HOUR_SECONDS,
          });
        return (
          t < c.length &&
            p.set({
              membershipFormResponse: {
                answers: {
                  answers: [{ question: u, text: c[t] }],
                  memberTag: null,
                  memberTagPrompt: null,
                },
                type: "loaded",
              },
            }),
          m.add(p),
          { chat: l, request: p }
        );
      });
    }
    function E(t) {
      var n = t.filter(function (e) {
        return !e.isLocked;
      });
      return []
        .concat(
          n.filter(o("WAWebFrontendChatGetters").getIsCommunity).slice(0, 1),
          n.filter(function (e) {
            return !o("WAWebFrontendChatGetters").getIsCommunity(e);
          }),
        )
        .slice(0, e);
    }
    ((l.sampleJoinRequestDecisions = d),
      (l.getSampleJoinRequestRows = h),
      (l.isSampleJoinRequest = y),
      (l.decideSampleJoinRequests = C),
      (l.approveAllUnlessSample = b),
      (l.openRequestsUnlessSample = v));
  },
  98,
);
