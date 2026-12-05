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
      u = 3600,
      c = "Which neighbourhood?",
      d = ["Oak Hollow", "Maple Street"],
      m = new (r("WAWebEventEmitter"))(),
      p = new WeakSet(),
      _ = new Set(),
      f = [],
      g = [],
      h = null;
    function y(e) {
      var t = o("WAWebContactsAndGroupsSampleData").getSampleDataSession();
      return (
        (f.length === 0 ||
          h !== t ||
          f.some(function (t) {
            return !e.includes(t.chat);
          })) &&
          (h !== t && (_ = new Set()), (f = E(e)), (g = R()), (h = t)),
        g
      );
    }
    function C(e) {
      return p.has(e);
    }
    function b(e) {
      (f
        .filter(function (t) {
          return e.includes(t.request);
        })
        .forEach(function (e) {
          return _.add(L(e));
        }),
        (g = R()),
        m.trigger("change"),
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast());
    }
    function v(e, t, n) {
      if (e.some(C)) {
        (b(e), n(e.length, 0, null));
        return;
      }
      t();
    }
    function S(e, t) {
      if (e.some(C)) {
        o("WAWebContactsAndGroupsSampleData").showSampleDataToast();
        return;
      }
      t();
    }
    function R() {
      return f.filter(function (e) {
        return !_.has(L(e));
      });
    }
    function L(e) {
      var t = e.chat,
        n = e.request;
      return t.id.toString() + ":" + n.id.toString();
    }
    function E(e) {
      var t = k(e),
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
          m = t % 2 === 1 ? i[(t + 1) % i.length][1] : null,
          _ = new (r("WAWebGroupMembershipApprovalRequestModel"))({
            addedBy:
              (n = m == null ? void 0 : m.id) != null
                ? n
                : o("WAWebUserUtils").getMeUserOrThrow(),
            id: s.id,
            requestMethod:
              m != null
                ? o("WAWebRequestMethodType").RequestMethod.NonAdminAdd
                : o("WAWebRequestMethodType").RequestMethod.InviteLink,
            t: a - (t + 1) * u,
          });
        return (
          t < d.length &&
            _.set({
              membershipFormResponse: {
                answers: {
                  answers: [{ question: c, text: d[t] }],
                  memberTag: null,
                  memberTagPrompt: null,
                },
                type: "loaded",
              },
            }),
          p.add(_),
          { chat: l, request: _ }
        );
      });
    }
    function k(t) {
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
    ((l.sampleJoinRequestDecisions = m),
      (l.getSampleJoinRequestRows = y),
      (l.isSampleJoinRequest = C),
      (l.decideSampleJoinRequests = b),
      (l.approveAllUnlessSample = v),
      (l.openRequestsUnlessSample = S));
  },
  98,
);
