__d(
  "WAWebMessageDrag",
  [
    "WAAbortError",
    "WALogger",
    "WAPromiseEach",
    "WAWebAlbumMediaCells",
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
      return _(function (e, n) {
        var r;
        return t.type === o("WAWebMsgType").MSG_TYPE.ALBUM &&
          (r = o("WAWebAlbumMediaCells").getAlbumMediaMsgAt(e, n)) != null
          ? r
          : t;
      }, n);
    }
    function p(e) {
      var t = e.selectable;
      return _(o("WAWebAlbumMediaCells").getAlbumMediaMsgAt, t);
    }
    function _(e, t) {
      return {
        onMouseDownCapture: function (r) {
          var n = r.currentTarget,
            o = t === !0 ? null : e(r.target, n),
            a = o != null ? x(r.target, o) : null;
          o != null && a != null
            ? (d.set(n, { handle: a, msg: o }), (n.draggable = !0))
            : d.delete(n) && n.removeAttribute("draggable");
        },
        onMouseOverCapture: function (r) {
          var n = t === !0 ? null : e(r.target, r.currentTarget);
          n != null && $(r.target, n) && f(n);
        },
        onDragStart: function (r) {
          t !== !0 && g(r, e);
        },
        onDragEnd: function () {
          (o("WAWebForwardDrag").endForwardDrag(),
            o("WAWebMediaDragOut").endMediaDragOut());
        },
      };
    }
    function f(e) {
      o("WAWebMediaDragOut").isDragOutMedia(e)
        ? o("WAWebMediaDragOut").prepareMediaDragOut(e)
        : k(e, { suppressExposure: !0 }) &&
          o("WAWebMediaDragOut").prepareMediaDragToChat(e);
    }
    function g(e, t) {
      var n = t(e.target, e.currentTarget),
        r = d.get(e.currentTarget);
      n != null && T(e.target, n)
        ? h(e, n)
        : r != null && D(e, r.msg) && y(e, r.msg);
    }
    function h(e, t) {
      var n = k(t),
        r =
          n ||
          o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
            o("WAWebDragAndDropGatingUtils").DragAndDropCapability.DragOut,
          )
            ? b(t)
            : [];
      r.length > 0
        ? v(e, r)
        : n &&
          I(t) &&
          o("WAWebForwardDrag").addForwardDrag(e.dataTransfer, [t], e.target);
    }
    function y(e, t) {
      var n = C(t);
      if (n.length > 0) {
        v(e, n);
        return;
      }
      var r = e.dataTransfer;
      (r.clearData(),
        (r.effectAllowed = "copy"),
        L(e),
        E(t) && o("WAWebForwardDrag").addForwardDrag(r, [t], e.target),
        o("WAWebMediaDragOut").addMediaDragOut(r, t));
    }
    function C(e) {
      var t = o("WAWebMediaDragOut").getUnacceptedDragOutMsgs(e);
      return [].concat(
        t,
        b(e).filter(function (e) {
          return !t.includes(e);
        }),
      );
    }
    function b(e) {
      return [e]
        .concat(
          o("WAWebMessageAssociationUIUtils").getHiddenAssociatedMessages(e.id),
        )
        .filter(function (e) {
          return o("WAWebHarmfulFileWarningGate").needsHarmfulFileWarning(e);
        });
    }
    function v(e, t) {
      (e.preventDefault(), R(), S(t));
    }
    async function S(t) {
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
    function R() {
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
    function L(e) {
      var t,
        n,
        r = (t = d.get(e.currentTarget)) == null ? void 0 : t.handle;
      if (r != null) {
        var o = r.matches(s) && (n = r.querySelector(u)) != null ? n : r,
          a = o.getBoundingClientRect(),
          i = a.height,
          l = a.left,
          c = a.top,
          m = a.width;
        e.dataTransfer.setDragImage(
          o,
          Math.min(Math.max(e.clientX - l, 0), m),
          Math.min(Math.max(e.clientY - c, 0), i),
        );
      }
    }
    function E(e) {
      return k(e) && I(e);
    }
    function k(e, t) {
      return (
        o("WAWebDragAndDropGatingUtils").isDragAndDropCapabilityEnabled(
          o("WAWebDragAndDropGatingUtils").DragAndDropCapability.DragToChat,
          t,
        ) && o("WAWebMediaDragFiles").isDraggableMediaMsg(e, t)
      );
    }
    function I(e) {
      return (
        o("WAWebMediaDragFiles").isMediaDownloaded(e) ||
        o("WAWebMediaDragOut").hasPreparedMediaFile(e)
      );
    }
    function T(e, t) {
      return (
        t.type === o("WAWebMsgType").MSG_TYPE.IMAGE &&
        e instanceof HTMLImageElement &&
        e.draggable
      );
    }
    function D(e, t) {
      return (
        e.currentTarget instanceof HTMLElement &&
        e.currentTarget.draggable &&
        N(t)
      );
    }
    function x(e, t) {
      var n = P(e, t);
      return n != null && N(t) ? n : null;
    }
    function $(e, t) {
      return P(e, t) != null;
    }
    function P(e, t) {
      if (
        !(e instanceof Element) ||
        (t.type !== o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
          t.type !== o("WAWebMsgType").MSG_TYPE.VIDEO)
      )
        return null;
      var n = t.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT ? s : c;
      return e.closest(n);
    }
    function N(e) {
      return (
        (e.type === o("WAWebMsgType").MSG_TYPE.DOCUMENT ||
          e.type === o("WAWebMsgType").MSG_TYPE.VIDEO) &&
        (E(e) || o("WAWebMediaDragOut").canDragMediaOut(e))
      );
    }
    ((l.getMessageRowDragHandlers = m), (l.getAlbumRowDragHandlers = p));
  },
  98,
);
