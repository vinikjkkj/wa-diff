__d(
  "WAWebHatchApprovalBatches",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.attentionMode !== "background";
    }
    function l(e) {
      return (
        e.isExclusive ||
        e.isPurchase === !0 ||
        e.payloadType === "browser_task_confirmation" ||
        e.payloadType === "purchase_preapproval" ||
        e.credentialSelection != null
      );
    }
    function s(t) {
      return [].concat(
        u(t.filter(e)),
        u(
          t.filter(function (t) {
            return !e(t);
          }),
        ),
      );
    }
    function u(e) {
      var t = [],
        n = [];
      for (var r of e) l(r) ? t.push([r]) : n.push(r);
      return n.length > 0 ? [].concat(t, [n]) : t;
    }
    function c(e) {
      var t;
      return (t = s(e)[0]) != null ? t : [];
    }
    function d(e, t) {
      var n;
      return (n = s(t).find(function (t) {
        return t.some(function (t) {
          return t.approvalId === e;
        });
      })) != null
        ? n
        : [];
    }
    function m(e) {
      var t = e[0],
        n = babelHelpers.arrayLikeToArray(e).slice(1);
      if (t == null) return [];
      var r = t.decisionOptions.filter(function (e) {
          return n.every(function (t) {
            return t.decisionOptions.some(function (t) {
              return (
                t.kind === e.kind &&
                t.alwaysScope === e.alwaysScope &&
                (e.alwaysScope === "" || t.labelText === e.labelText)
              );
            });
          });
        }),
        o = new Set(),
        a = [];
      for (var i of r) {
        var l = i.kind + "\0" + i.alwaysScope;
        o.has(l) || (o.add(l), a.push(i));
      }
      return a;
    }
    function p(e, t, n) {
      var r = [];
      for (var o of e) {
        var a = n(o.approvalId);
        if (!(a == null || l(a))) {
          var i = a.decisionOptions.find(function (e) {
            return (
              e.kind === t.kind &&
              e.alwaysScope === t.alwaysScope &&
              (t.alwaysScope === "" || e.labelText === t.labelText)
            );
          });
          i != null && r.push({ approvalId: a.approvalId, option: i });
        }
      }
      return r;
    }
    ((i.isBlockingHatchApproval = e),
      (i.isExclusiveHatchApproval = l),
      (i.partitionExclusiveApprovals = s),
      (i.getApprovalsToReviewNow = c),
      (i.batchContaining = d),
      (i.commonDecisionOptions = m),
      (i.hatchSweepTargets = p));
  },
  66,
);
