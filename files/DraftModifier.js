__d(
  "DraftModifier",
  [
    "invariant",
    "CharacterMetadata",
    "ContentStateInlineStyle",
    "applyEntityToContentState",
    "getCharacterRemovalRange",
    "getContentStateFragment",
    "immutable",
    "insertFragmentIntoContentState",
    "insertTextIntoContentState",
    "modifyBlockForContentState",
    "removeEntitiesAtEdges",
    "removeRangeFromContentState",
    "splitBlockInContentState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("immutable").OrderedSet,
      s = {
        replaceText: function (r, o, a, i, l) {
          var t = n("removeEntitiesAtEdges")(r, o),
            s = n("removeRangeFromContentState")(t, o),
            u = n("CharacterMetadata").create({
              style: i || e(),
              entity: l || null,
            });
          return n("insertTextIntoContentState")(
            s,
            s.getSelectionAfter(),
            a,
            u,
          );
        },
        insertText: function (t, n, r, o, a) {
          return (n.isCollapsed() || l(0, 4661), s.replaceText(t, n, r, o, a));
        },
        moveText: function (t, r, o) {
          var e = n("getContentStateFragment")(t, r),
            a = s.removeRange(t, r, "backward");
          return s.replaceWithFragment(a, o, e);
        },
        replaceWithFragment: function (t, r, o, a) {
          a === void 0 && (a = "REPLACE_WITH_NEW_DATA");
          var e = n("removeEntitiesAtEdges")(t, r),
            i = n("removeRangeFromContentState")(e, r);
          return n("insertFragmentIntoContentState")(
            i,
            i.getSelectionAfter(),
            o,
            a,
          );
        },
        removeRange: function (t, r, o) {
          var e = r;
          r.getIsBackward() &&
            (e = r.merge({
              anchorKey: r.getFocusKey(),
              anchorOffset: r.getFocusOffset(),
              focusKey: r.getAnchorKey(),
              focusOffset: r.getAnchorOffset(),
              isBackward: !1,
            }));
          var a = e.getAnchorKey(),
            i = e.getFocusKey(),
            l = t.getBlockForKey(a),
            s = t.getBlockForKey(i),
            u = e.getStartOffset(),
            c = e.getEndOffset(),
            d = l.getEntityAt(u),
            m = s.getEntityAt(c - 1);
          if (a === i && d && d === m) {
            var p = n("getCharacterRemovalRange")(t.getEntityMap(), l, s, e, o);
            return n("removeRangeFromContentState")(t, p);
          }
          var _ = n("removeEntitiesAtEdges")(t, e);
          return n("removeRangeFromContentState")(_, e);
        },
        splitBlock: function (t, r) {
          var e = n("removeEntitiesAtEdges")(t, r),
            o = n("removeRangeFromContentState")(e, r);
          return n("splitBlockInContentState")(o, o.getSelectionAfter());
        },
        applyInlineStyle: function (t, r, o) {
          return n("ContentStateInlineStyle").add(t, r, o);
        },
        removeInlineStyle: function (t, r, o) {
          return n("ContentStateInlineStyle").remove(t, r, o);
        },
        setBlockType: function (t, r, o) {
          return n("modifyBlockForContentState")(t, r, function (e) {
            return e.merge({ type: o, depth: 0 });
          });
        },
        setBlockData: function (t, r, o) {
          return n("modifyBlockForContentState")(t, r, function (e) {
            return e.merge({ data: o });
          });
        },
        mergeBlockData: function (t, r, o) {
          return n("modifyBlockForContentState")(t, r, function (e) {
            return e.merge({ data: e.getData().merge(o) });
          });
        },
        applyEntity: function (t, r, o) {
          var e = n("removeEntitiesAtEdges")(t, r);
          return n("applyEntityToContentState")(e, r, o);
        },
      };
    a.exports = s;
  },
  null,
);
