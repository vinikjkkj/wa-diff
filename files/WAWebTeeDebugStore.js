__d(
  "WAWebTeeDebugStore",
  ["WAWebProtobufsAITee.pb", "WAWebTeeEnums", "err"],
  function (t, n, r, o, a, i, l) {
    var e = 100,
      s = 1,
      u = [],
      c = new Map(),
      d = [];
    function m(e) {
      return (
        d.push(e),
        function () {
          var t = d.indexOf(e);
          t !== -1 && d.splice(t, 1);
        }
      );
    }
    function p() {
      return u;
    }
    function _() {
      return o("WAWebTeeEnums").TeeClientMode.MOCK;
    }
    function f(t, n) {
      var o = {
        id: s++,
        timestamp: Date.now(),
        requestType: t,
        request: n,
        responses: [],
        status: "pending",
        resolveResponse: null,
        rejectResponse: null,
      };
      for (u.unshift(o), c.set(o.id, o); u.length > e; ) {
        var a = u.pop();
        a != null &&
          (c.delete(a.id),
          a.rejectResponse != null &&
            (a.rejectResponse(r("err")("TEE debug entry evicted from store")),
            (a.rejectResponse = null),
            (a.resolveResponse = null)));
      }
      return (v(), o);
    }
    function g(e, t, n) {
      var r,
        a,
        i,
        l = c.get(e);
      if (l != null) {
        var s = typeof t == "string" ? t : (r = t[0]) != null ? r : "",
          u = typeof t == "string" ? [t] : [].concat(t),
          d = l.request,
          m = {
            commonMetadata: y({
              identifier:
                (a = (i = d.commonMetadata) == null ? void 0 : i.identifier) !=
                null
                  ? a
                  : crypto.randomUUID(),
              status: n,
            }),
          };
        (d.summaryRequest != null &&
          (m.summaryResponse = { status: n, text: s }),
          d.wwaiRequest != null &&
            (m.wwaiResponse = { status: n, suggestions: u }),
          (d.teeChatRequest != null || d.chatParticipationRequest != null) &&
            (m.teeChatResponse = {
              clientToolRequests: [],
              messageAddOns: [],
              messageId: String(Date.now()),
              response: s,
              skillUpdates: [],
              toolCalls: [],
            }),
          l.responses.push(m),
          n !== o("WAWebProtobufsAITee.pb").TEEResponseStatus.IN_PROGRESS
            ? (l.status = "completed")
            : (l.status = "streaming"),
          l.resolveResponse != null &&
            (l.resolveResponse(m), (l.resolveResponse = null)),
          v());
      }
    }
    function h(e, t) {
      var n,
        r = c.get(e);
      if (r != null) {
        var a = Number((n = t.commonMetadata) == null ? void 0 : n.status);
        (r.responses.push(t),
          a !==
          Number(o("WAWebProtobufsAITee.pb").TEEResponseStatus.IN_PROGRESS)
            ? (r.status = "completed")
            : (r.status = "streaming"),
          r.resolveResponse != null &&
            (r.resolveResponse(t), (r.resolveResponse = null)),
          v());
      }
    }
    function y(e) {
      var t = e.identifier,
        n = e.status;
      return {
        attestationBundles: [],
        dynamicArtifactDigests: [],
        identifier: t,
        status: n,
      };
    }
    function C(e, t) {
      var n = c.get(e);
      n != null &&
        ((n.status = "completed"),
        n.rejectResponse != null &&
          (n.rejectResponse(r("err")(t)),
          (n.rejectResponse = null),
          (n.resolveResponse = null)),
        v());
    }
    function b() {
      for (var e of u)
        e.rejectResponse != null &&
          (e.rejectResponse(r("err")("TEE debug entries cleared")),
          (e.rejectResponse = null),
          (e.resolveResponse = null));
      ((u.length = 0), c.clear(), v());
    }
    function v() {
      for (var e of d) e();
    }
    ((l.subscribe = m),
      (l.getEntries = p),
      (l.getMode = _),
      (l.addRequest = f),
      (l.submitResponse = g),
      (l.submitRawResponse = h),
      (l.buildMockResponseMetadata = y),
      (l.rejectEntry = C),
      (l.clearEntries = b));
  },
  98,
);
