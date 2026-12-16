__d(
  "WAWebGroupStringsAction",
  [
    "fbt",
    "WAWebContactCollection",
    "WAWebFbtIntlList",
    "WAWebFrontendContactGetters",
    "WAWebWid",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return r("WAWebFbtIntlList")(
        e.map(function (e) {
          return o("WAWebFrontendContactGetters").getFormattedShortName(e);
        }),
        r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
        r("WAWebFbtIntlList").DELIMITERS.COMMA,
      ).toString();
    }
    function u(t, n, r) {
      return (r === void 0 && (r = e), c(t, C, b, v, n, r));
    }
    function c(t, n, a, i, l, s) {
      s === void 0 && (s = e);
      var u;
      if (t.status === 207) {
        var c = {};
        t.participants.forEach(function (e) {
          var t = e.userWid;
          if (r("WAWebWid").isWid(t)) {
            var n = e.code,
              a = n;
            if (n !== "403" && n !== "207") {
              if (n === "421") {
                var i,
                  l,
                  s =
                    (i =
                      (l = e.subCode) == null
                        ? void 0
                        : l.membershipApprovalRequestError) != null
                      ? i
                      : "";
                a = n + ":" + s;
              }
              c[a] || (c[a] = []);
              var u = o("WAWebContactCollection").ContactCollection.get(t);
              u && c[a].push(u);
            }
          }
        });
        var _ = [];
        for (var f in c) {
          var g = f.split(":"),
            h = g[0],
            y = g[1] != null && g[1] !== "" ? parseInt(g[1], 10) : void 0,
            C = d(n, a, p, parseInt(h, 10), y, c[f], s);
          C && _.push(C);
        }
        _.length > 0 ? (u = _.join("\n")) : (u = i());
      } else u = d(n, a, m, t.status, void 0, l, s);
      return u;
    }
    function d(e, t, n, r, o, a, i) {
      var l = i(a),
        s = r === 200,
        u = s ? e(l, a.length) : t(l, a.length, r),
        c = s ? "" : n(r, o, a.length);
      return u.toString() + c.toString();
    }
    function m(e, t) {
      var n = "";
      switch (e) {
        case 403:
          n = " " + s._(/*BTDS*/ "").toString();
          break;
        case 408:
          n = " " + s._(/*BTDS*/ "", [s._plural(1)]).toString();
          break;
        case 404:
          n = " " + s._(/*BTDS*/ "").toString();
          break;
        case 429:
          n = " " + s._(/*BTDS*/ "").toString();
          break;
      }
      return n;
    }
    function p(e, t, n) {
      var r = "";
      switch (e) {
        case 401:
        case 406:
        case 409:
          break;
        case 404:
          r = " " + s._(/*BTDS*/ "", [s._plural(n)]).toString();
          break;
        case 408:
          r = " " + s._(/*BTDS*/ "", [s._plural(n)]).toString();
          break;
        case 419:
          r = " " + s._(/*BTDS*/ "").toString();
          break;
        case 421: {
          t == null
            ? (r = " " + s._(/*BTDS*/ "", [s._plural(n)]).toString())
            : t === 304 && (r = " " + s._(/*BTDS*/ "").toString());
          break;
        }
        case 402: {
          r = " " + s._(/*BTDS*/ "", [s._plural(n)]).toString();
          break;
        }
        case 500:
          r = " " + s._(/*BTDS*/ "").toString();
          break;
        default:
          r = " " + s._(/*BTDS*/ "").toString();
          break;
      }
      return r;
    }
    function _(e, t) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function f(e, t) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function g(e) {
      var t = e._status,
        n = e.memberNames,
        r = e.plural;
      return s._(/*BTDS*/ "", [s._plural(r), s._param("memberNames", n)]);
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y(e, t) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function C(e, t) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function b(e, t, n) {
      switch (n) {
        case 406:
          return s._(/*BTDS*/ "", [s._param("member", e)]);
        default:
          return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
      }
    }
    function v() {
      return s._(/*BTDS*/ "");
    }
    function S(e, t) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function R(e, t, n) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function L() {
      return s._(/*BTDS*/ "");
    }
    function E(e, t, n) {
      switch (n) {
        case 406:
          return s._(/*BTDS*/ "", [s._param("member", e)]);
        default:
          return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
      }
    }
    function k(e, t) {
      return s._(/*BTDS*/ "", [s._plural(t), s._param("memberNames", e)]);
    }
    function I() {
      return s._(/*BTDS*/ "");
    }
    ((l.formatMemberNames = e),
      (l.formatRemoveResult = u),
      (l.formatResult = c),
      (l.addingString = _),
      (l.addSuccessString = f),
      (l.addFailedString = g),
      (l.addPartialFailedString = h),
      (l.removingString = y),
      (l.promoteSuccessString = S),
      (l.promoteFailedString = R),
      (l.promotePartialFailedString = L),
      (l.demoteFailedString = E),
      (l.demoteSuccessString = k),
      (l.demotePartialFailedString = I));
  },
  226,
);
