__d(
  "WAWebMessageDrag",
  [
    "WAAbortError",
    "WALogger",
    "WAPromiseEach",
    "WAWebDragAndDropGatingUtils",
    "WAWebForwardDrag",
    "WAWebHarmfulFileWarningGate",
    "WAWebMediaDragFiles",
    "WAWebMediaDragOut",
    "WAWebMessageAssociationUIUtils",
    "WAWebMsgType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = '[data-testid="document-thumb"]',
      u = '[data-testid="document-thumb-details"]',
      c = '[data-testid="video-content"]',
      d = new WeakMap();
    function m(e) {
      var t = e.msg,
        n = e.selectable;
      return {
        onMouseDownCapture: function (r) {
          var e = r.currentTarget,
            o = n === !0 ? null : k(r.target, t);
          o != null
            ? (d.set(e, o), (e.draggable = !0))
            : d.delete(e) && e.removeAttribute("draggable");
        },
        onMouseOverCapture: function (r) {
          n === !0 ||
            !I(r.target, t) ||
            (o("WAWebMediaDragOut").isDragOutMedia(t)
              ? o("WAWebMediaDragOut").prepareMediaDragOut(t)
              : S(t, { suppressExposure: !0 }) &&
                o("WAWebMediaDragOut").prepareMediaDragToChat(t));
        },
        onDragStart: function (r) {
          n !== !0 && (L(r.target, t) ? p(r, t) : E(r, t) && _(r, t));
        },
        onDragEnd: function () {
          (o("WAWebForwardDrag").endForwardDrag(),
            o("WAWebMediaDragOut").endMediaDragOut());
        },
      };
    }
    function p(e, t) {
      var n = S(t),
        r =
          n ||
          o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
            o("WAWebDragAndDropGatingUtils").DragAndDropCapability.DragOut,
          )
            ? g(t)
            : [];
      r.length > 0
        ? h(e, r)
        : n &&
          R(t) &&
          o("WAWebForwardDrag").addForwardDrag(e.dataTransfer, [t]);
    }
    function _(e, t) {
      var n = f(t);
      if (n.length > 0) {
        h(e, n);
        return;
      }
      var r = e.dataTransfer;
      (r.clearData(),
        (r.effectAllowed = "copy"),
        b(e),
        v(t) && o("WAWebForwardDrag").addForwardDrag(r, [t]),
        o("WAWebMediaDragOut").addMediaDragOut(r, t));
    }
    function f(e) {
      var t = o("WAWebMediaDragOut").getUnacceptedDragOutMsgs(e);
      return [].concat(
        t,
        g(e).filter(function (e) {
          return !t.includes(e);
        }),
      );
    }
    function g(e) {
      return [e]
        .concat(
          o("WAWebMessageAssociationUIUtils").getHiddenAssociatedMessages(e.id),
        )
        .filter(function (e) {
          return o("WAWebHarmfulFileWarningGate").needsHarmfulFileWarning(e);
        });
    }
    function h(e, t) {
      (e.preventDefault(), C(), y(t));
    }
    async function y(t) {
      try {
        await o("WAPromiseEach").promiseEach(
          t,
          o("WAWebHarmfulFileWarningGate").confirmHarmfulFileIfNeeded,
        );
      } catch (t) {
        o("WAAbortError").isAbortError(t) ||
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "media drag: the possibly-harmful file warning failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("media-drag-harmful-file-warning-failed");
      }
    }
    function C() {
      var e = new AbortController(),
        t = { capture: !0, signal: e.signal },
        n = function () {
          var e;
          return (e = window.getSelection()) == null
            ? void 0
            : e.removeAllRanges();
        },
        r = function () {
          return e.abort();
        };
      (n(),
        document.addEventListener("selectionchange", n, t),
        document.addEventListener(
          "mouseup",
          function () {
            (r(), self.setTimeout(n, 0));
          },
          t,
        ));
      for (var o of ["mousedown", "keydown"])
        document.addEventListener(o, r, t);
      window.addEventListener("blur", r, { signal: e.signal });
    }
    function b(e) {
      var t,
        n = d.get(e.currentTarget);
      if (n != null) {
        var r = n.matches(s) && (t = n.querySelector(u)) != null ? t : n,
          o = r.getBoundingClientRect(),
          a = o.height,
          i = o.left,
          l = o.top,
          c = o.width;
        e.dataTransfer.setDragImage(
          r,
          Math.min(Math.max(e.clientX - i, 0), c),
          Math.min(Math.max(e.clientY - l, 0), a),
        );
      }
    }
    function v(e) {
      return S(e) && R(e);
    }
    function S(e, t) {
      return (
        o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
          o("WAWebDragAndDropGatingUtils").DragAndDropCapability.DragToChat,
          t,
        ) && o("WAWebMediaDragFiles").isDraggableMediaMsg(e, t)
      );
    }
    function R(e) {
      return (
        o("WAWebMediaDragFiles").isMediaDownloaded(e) ||
        o("WAWebMediaDragOut").hasPreparedMediaFile(e)
      );
    }
    function L(e, t) {
      return (
        t.type === o("WAWebMsgType").MSG_TYPE.IMAGE &&
        e instanceof HTMLImageElement &&
        e.draggable
      );
    }
    function E(e, t) {
      return (
        e.currentTarget instanceof HTMLElement &&
        e.currentTarget.draggable &&
        D(t)
      );
    }
    function k(e, t) {
      var n = T(e, t);
      return n != null && D(t) ? n : null;
    }
    function I(e, t) {
      return T(e, t) != null;
    }
    function T(e, t) {
      if (
        !(e instanceof Element) ||
        (t.type !== o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
          t.type !== o("WAWebMsgType").MSG_TYPE.VIDEO)
      )
        return null;
      var n = t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT ? s : c;
      return e.closest(n);
    }
    function D(e) {
      return (
        (e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
          e.type === o("WAWebMsgType").MSG_TYPE.VIDEO) &&
        (v(e) || o("WAWebMediaDragOut").canDragMediaOut(e))
      );
    }
    l.getMessageRowDragHandlers = m;
  },
  98,
);
