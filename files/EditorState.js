__d(
  "EditorState",
  [
    "BlockTree",
    "ContentState",
    "EditorBidiService",
    "SelectionState",
    "immutable",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e,
      l = (e = n("immutable")).List,
      s = e.OrderedMap,
      u = e.OrderedSet,
      c = e.Record,
      d = e.Stack,
      m = {
        allowUndo: !0,
        currentContent: null,
        decorator: null,
        directionMap: null,
        forceSelection: !1,
        inCompositionMode: !1,
        inlineStyleOverride: null,
        lastChangeType: null,
        nativelyRenderedContent: null,
        redoStack: d(),
        selection: null,
        treeMap: null,
        undoStack: d(),
      },
      p = c(m),
      _ = (function () {
        function e(e) {
          this.$1 = e;
        }
        ((e.createEmpty = function (t) {
          return this.createWithText("", t);
        }),
          (e.createWithText = function (r, o) {
            return e.createWithContent(n("ContentState").createFromText(r), o);
          }),
          (e.createWithContent = function (r, o) {
            if (r.getBlockMap().count() === 0) return e.createEmpty(o);
            var t = r.getBlockMap().first().getKey();
            return e.create({
              currentContent: r,
              undoStack: d(),
              redoStack: d(),
              decorator: o || null,
              selection: n("SelectionState").createEmpty(t),
            });
          }),
          (e.create = function (r) {
            var t = r.currentContent,
              o = r.decorator,
              a = babelHelpers.extends({}, r, {
                treeMap: g(t, o),
                directionMap: n("EditorBidiService").getDirectionMap(t),
              });
            return new e(new p(a));
          }),
          (e.fromJS = function (r) {
            return new e(
              new p(
                babelHelpers.extends({}, r, {
                  directionMap:
                    r.directionMap != null ? s(r.directionMap) : r.directionMap,
                  inlineStyleOverride:
                    r.inlineStyleOverride != null
                      ? u(r.inlineStyleOverride)
                      : r.inlineStyleOverride,
                  nativelyRenderedContent:
                    r.nativelyRenderedContent != null
                      ? n("ContentState").fromJS(r.nativelyRenderedContent)
                      : r.nativelyRenderedContent,
                  redoStack:
                    r.redoStack != null
                      ? d(
                          r.redoStack.map(function (e) {
                            return n("ContentState").fromJS(e);
                          }),
                        )
                      : r.redoStack,
                  selection:
                    r.selection != null
                      ? new (n("SelectionState"))(r.selection)
                      : r.selection,
                  treeMap:
                    r.treeMap != null
                      ? s(r.treeMap).map(function (e) {
                          return l(e).map(function (e) {
                            return n("BlockTree").fromJS(e);
                          });
                        })
                      : r.treeMap,
                  undoStack:
                    r.undoStack != null
                      ? d(
                          r.undoStack.map(function (e) {
                            return n("ContentState").fromJS(e);
                          }),
                        )
                      : r.undoStack,
                  currentContent: n("ContentState").fromJS(r.currentContent),
                }),
              ),
            );
          }),
          (e.set = function (n, r) {
            var t = n.getImmutable().withMutations(function (e) {
              var t = e.get("decorator"),
                o = t;
              r.decorator === null
                ? (o = null)
                : r.decorator && (o = r.decorator);
              var a = r.currentContent || n.getCurrentContent();
              if (o !== t) {
                var i = e.get("treeMap"),
                  l;
                (o && t ? (l = y(a, a.getBlockMap(), i, o, t)) : (l = g(a, o)),
                  e.merge({
                    decorator: o,
                    treeMap: l,
                    nativelyRenderedContent: null,
                  }));
                return;
              }
              var s = n.getCurrentContent();
              (a !== s &&
                e.set("treeMap", h(n, a.getBlockMap(), a.getEntityMap(), o)),
                e.merge(r));
            });
            return new e(t);
          }));
        var t = e.prototype;
        return (
          (t.toJS = function () {
            return this.getImmutable().toJS();
          }),
          (t.getAllowUndo = function () {
            return this.getImmutable().get("allowUndo");
          }),
          (t.getCurrentContent = function () {
            return this.getImmutable().get("currentContent");
          }),
          (t.getUndoStack = function () {
            return this.getImmutable().get("undoStack");
          }),
          (t.getRedoStack = function () {
            return this.getImmutable().get("redoStack");
          }),
          (t.getSelection = function () {
            return this.getImmutable().get("selection");
          }),
          (t.getDecorator = function () {
            return this.getImmutable().get("decorator");
          }),
          (t.isInCompositionMode = function () {
            return this.getImmutable().get("inCompositionMode");
          }),
          (t.mustForceSelection = function () {
            return this.getImmutable().get("forceSelection");
          }),
          (t.getNativelyRenderedContent = function () {
            return this.getImmutable().get("nativelyRenderedContent");
          }),
          (t.getLastChangeType = function () {
            return this.getImmutable().get("lastChangeType");
          }),
          (t.getInlineStyleOverride = function () {
            return this.getImmutable().get("inlineStyleOverride");
          }),
          (e.setInlineStyleOverride = function (n, r) {
            return e.set(n, { inlineStyleOverride: r });
          }),
          (t.getCurrentInlineStyle = function () {
            var e = this.getInlineStyleOverride();
            if (e != null) return e;
            var t = this.getCurrentContent(),
              n = this.getSelection();
            return n.isCollapsed() ? b(t, n) : v(t, n);
          }),
          (t.getBlockTree = function (t) {
            return this.getImmutable().getIn(["treeMap", t]);
          }),
          (t.isSelectionAtStartOfContent = function () {
            var e = this.getCurrentContent().getBlockMap().first().getKey();
            return this.getSelection().hasEdgeWithin(e, 0, 0);
          }),
          (t.isSelectionAtEndOfContent = function () {
            var e = this.getCurrentContent(),
              t = e.getBlockMap(),
              n = t.last(),
              r = n.getLength();
            return this.getSelection().hasEdgeWithin(n.getKey(), r, r);
          }),
          (t.getDirectionMap = function () {
            return this.getImmutable().get("directionMap");
          }),
          (e.acceptSelection = function (t, n) {
            return f(t, n, !1);
          }),
          (e.forceSelection = function (t, n) {
            var e = n.getHasFocus() ? n : n.set("hasFocus", !0);
            return f(t, e, !0);
          }),
          (e.moveSelectionToEnd = function (r) {
            var t = r.getCurrentContent(),
              o = t.getLastBlock(),
              a = o.getKey(),
              i = o.getLength();
            return e.acceptSelection(
              r,
              new (n("SelectionState"))({
                anchorKey: a,
                anchorOffset: i,
                focusKey: a,
                focusOffset: i,
                isBackward: !1,
              }),
            );
          }),
          (e.moveFocusToEnd = function (n) {
            var t = e.moveSelectionToEnd(n);
            return e.forceSelection(t, t.getSelection());
          }),
          (e.push = function (r, o, a, i) {
            if ((i === void 0 && (i = !0), r.getCurrentContent() === o))
              return r;
            var t = n("EditorBidiService").getDirectionMap(
              o,
              r.getDirectionMap(),
            );
            if (!r.getAllowUndo())
              return e.set(r, {
                currentContent: o,
                directionMap: t,
                lastChangeType: a,
                selection: o.getSelectionAfter(),
                forceSelection: i,
                inlineStyleOverride: null,
              });
            var l = r.getSelection(),
              s = r.getCurrentContent(),
              u = r.getUndoStack(),
              c = o;
            l !== s.getSelectionAfter() || C(r, a)
              ? ((u = u.push(s)), (c = c.setSelectionBefore(l)))
              : (a === "insert-characters" ||
                  a === "backspace-character" ||
                  a === "delete-character") &&
                (c = c.setSelectionBefore(s.getSelectionBefore()));
            var m = r.getInlineStyleOverride(),
              p = ["adjust-depth", "change-block-type", "split-block"];
            p.indexOf(a) === -1 && (m = null);
            var _ = {
              currentContent: c,
              directionMap: t,
              undoStack: u,
              redoStack: d(),
              lastChangeType: a,
              selection: o.getSelectionAfter(),
              forceSelection: i,
              inlineStyleOverride: m,
            };
            return e.set(r, _);
          }),
          (e.undo = function (r) {
            if (!r.getAllowUndo()) return r;
            var t = r.getUndoStack(),
              o = t.peek();
            if (!o) return r;
            var a = r.getCurrentContent(),
              i = n("EditorBidiService").getDirectionMap(
                o,
                r.getDirectionMap(),
              );
            return e.set(r, {
              currentContent: o,
              directionMap: i,
              undoStack: t.shift(),
              redoStack: r.getRedoStack().push(a),
              forceSelection: !0,
              inlineStyleOverride: null,
              lastChangeType: "undo",
              nativelyRenderedContent: null,
              selection: a.getSelectionBefore(),
            });
          }),
          (e.redo = function (r) {
            if (!r.getAllowUndo()) return r;
            var t = r.getRedoStack(),
              o = t.peek();
            if (!o) return r;
            var a = r.getCurrentContent(),
              i = n("EditorBidiService").getDirectionMap(
                o,
                r.getDirectionMap(),
              );
            return e.set(r, {
              currentContent: o,
              directionMap: i,
              undoStack: r.getUndoStack().push(a),
              redoStack: t.shift(),
              forceSelection: !0,
              inlineStyleOverride: null,
              lastChangeType: "redo",
              nativelyRenderedContent: null,
              selection: o.getSelectionAfter(),
            });
          }),
          (t.getImmutable = function () {
            return this.$1;
          }),
          e
        );
      })();
    function f(e, t, n) {
      return _.set(e, {
        selection: t,
        forceSelection: n,
        nativelyRenderedContent: null,
        inlineStyleOverride: null,
      });
    }
    function g(e, t) {
      return e
        .getBlockMap()
        .map(function (r) {
          return n("BlockTree").generate(e, r, t);
        })
        .toOrderedMap();
    }
    function h(e, t, r, o) {
      var a = e.getCurrentContent().replaceEntityMap(r),
        i = a.getBlockMap(),
        l = e.getImmutable().get("treeMap");
      return l.merge(
        t
          .toSeq()
          .filter(function (e, t) {
            return e !== i.get(t);
          })
          .map(function (e) {
            return n("BlockTree").generate(a, e, o);
          }),
      );
    }
    function y(e, t, r, o, a) {
      return r.merge(
        t
          .toSeq()
          .filter(function (t) {
            return o.getDecorations(t, e) !== a.getDecorations(t, e);
          })
          .map(function (t) {
            return n("BlockTree").generate(e, t, o);
          }),
      );
    }
    function C(e, t) {
      var n = e.getLastChangeType();
      return (
        t !== n ||
        (t !== "insert-characters" &&
          t !== "backspace-character" &&
          t !== "delete-character")
      );
    }
    function b(e, t) {
      var n = t.getStartKey(),
        r = t.getStartOffset(),
        o = e.getBlockForKey(n);
      return r > 0
        ? o.getInlineStyleAt(r - 1)
        : o.getLength()
          ? o.getInlineStyleAt(0)
          : S(e, n);
    }
    function v(e, t) {
      var n = t.getStartKey(),
        r = t.getStartOffset(),
        o = e.getBlockForKey(n);
      return r < o.getLength()
        ? o.getInlineStyleAt(r)
        : r > 0
          ? o.getInlineStyleAt(r - 1)
          : S(e, n);
    }
    function S(e, t) {
      var n = e
        .getBlockMap()
        .reverse()
        .skipUntil(function (e, n) {
          return n === t;
        })
        .skip(1)
        .skipUntil(function (e, t) {
          return e.getLength();
        })
        .first();
      return n ? n.getInlineStyleAt(n.getLength() - 1) : u();
    }
    a.exports = _;
  },
  null,
);
