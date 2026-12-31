__d(
  "WAWebHatchBrowserTaskMessageData",
  [
    "WAWebHatchBrowserTaskState",
    "WAWebHatchJarvisPresentation",
    "WAWebHatchJsonReaders",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.__typename === "GenAISingleLayoutViewModel" &&
          "primitive" in e
        ) {
          var t = e.primitive;
          return [t];
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.__typename === "GenAIHScrollLayoutViewModel" ||
            e.__typename === "GenAIGridLayoutViewModel" ||
            e.__typename === "GenAIVStackLayoutViewModel") &&
          "primitives" in e
        ) {
          var n = e.primitives;
          return n;
        }
        return [];
      })(e);
    }
    function s(e, t) {
      var n = function (n) {
          return (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "GenAIBrowserTaskPrimitive"
            ) {
              var r = e;
              return t(r);
            }
            return n;
          })(n);
        },
        r = d(e, t);
      return e.sections == null
        ? r
        : babelHelpers.extends({}, r, {
            sections: e.sections.map(function (e) {
              return babelHelpers.extends({}, e, {
                view_model: p(e.view_model, n),
              });
            }),
          });
    }
    function u(t) {
      var n,
        r = c(t);
      return [].concat(
        r != null ? [r] : [],
        ((n = t.sections) != null ? n : []).flatMap(function (t) {
          return e(t.view_model).flatMap(function (e) {
            return (function (e) {
              if (
                ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.__typename === "GenAIBrowserTaskPrimitive"
              ) {
                var t = e;
                return [t];
              }
              return [];
            })(e);
          });
        }),
      );
    }
    function c(e) {
      var t,
        n = o("WAWebHatchJarvisPresentation").getHatchJarvisPresentation(e);
      return (n == null ? void 0 : n.kind) === "browser_task" &&
        o("WAWebHatchJsonReaders").readNonEmptyString(
          n.data,
          "browser_task_id",
        ) != null
        ? babelHelpers.extends(
            {},
            JSON.parse((t = JSON.stringify(n.data)) != null ? t : ""),
            { __typename: "GenAIBrowserTaskPrimitive" },
          )
        : null;
    }
    function d(e, t) {
      var n = c(e),
        r = n != null ? t(n) : null;
      return r == null || r === n
        ? e
        : (function (t) {
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.__typename === "XMSGGenAIJarvisPayload"
            ) {
              var n = t;
              return babelHelpers.extends({}, e, {
                passthrough_payload: babelHelpers.extends({}, n, {
                  jarvis_envelope: m(
                    n.jarvis_envelope,
                    babelHelpers.extends({}, r, {
                      display_state: null,
                      display_status: null,
                    }),
                  ),
                }),
              });
            }
            return e;
          })(e.passthrough_payload);
    }
    function m(e, t) {
      var n = JSON.parse(e);
      return ((n.stream_event_row.payload.data = t), JSON.stringify(n));
    }
    function p(t, n) {
      return e(t).length === 0
        ? t
        : (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.__typename === "GenAISingleLayoutViewModel" &&
              "primitive" in e
            ) {
              var r = e.primitive,
                o = e;
              return babelHelpers.extends({}, o, { primitive: n(r) });
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              "primitives" in e
            ) {
              var a = e.primitives,
                i = e;
              return babelHelpers.extends({}, i, { primitives: a.map(n) });
            }
            return t;
          })(t);
    }
    function _(e, t) {
      return e == null
        ? t == null
        : Number.isFinite(e) && e >= 0 && (t == null || e >= t);
    }
    function f(e) {
      return (function (e) {
        return e === "complete" || e === "completed"
          ? "completed"
          : e === "failed"
            ? "failed"
            : e === "stopped"
              ? "stopped"
              : null;
      })(g(e));
    }
    function g(e) {
      return e == null ? void 0 : e.trim().toLowerCase();
    }
    function h(e) {
      var t, n, r, o, a, i;
      return JSON.stringify(
        [
          (t = e.id) == null ? void 0 : t.toString(),
          e.type,
          (n = e.subtype) != null ? n : null,
          (r = (o = e.latestEditMsgKey) == null ? void 0 : o.toString()) != null
            ? r
            : null,
          (a = e.latestEditSenderTimestampMs) != null ? a : null,
          e.unifiedResponseRawData == null
            ? null
            : Array.from(e.unifiedResponseRawData),
          (i = e.botSignatureVerificationMetadata) != null ? i : null,
        ],
        function (e, t) {
          return t instanceof ArrayBuffer ? Array.from(new Uint8Array(t)) : t;
        },
      );
    }
    function y(e, t) {
      var n = e.unifiedResponse,
        r = t == null ? void 0 : t.unifiedResponse;
      if (t == null || r == null || n == null || h(t) !== h(e)) return n;
      var a = new Map();
      for (var i of u(r)) {
        var l = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
            i.browser_task_id,
          ),
          c = a.get(l);
        (c == null || _(i.version, c.version)) && a.set(l, i);
      }
      return s(n, function (e) {
        var t = a.get(
          o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
            e.browser_task_id,
          ),
        );
        return t == null ||
          !_(t.version, e.version) ||
          f(t.state == null ? t.status : String(t.state)) == null
          ? e
          : babelHelpers.extends({}, e, {
              state: t.state,
              status: t.status,
              version: t.version,
              title: t.title,
              status_label: t.status_label,
              activity_title: t.activity_title,
              terminal_reason: t.terminal_reason,
            });
      });
    }
    ((l.writableBrowserTaskPrimitives = e),
      (l.mapBrowserTasks = s),
      (l.browserTaskCards = u),
      (l.presentedBrowserTask = c),
      (l.canReplace = _),
      (l.terminal = f),
      (l.messageIdentity = h),
      (l.preserveBrowserTaskMessageResponse = y));
  },
  98,
);
