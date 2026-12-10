__d(
  "WAWebLabelCollection",
  [
    "fbt",
    "$InternalEnum",
    "InsecureRandom",
    "Promise",
    "WALogger",
    "WAWebActionToast.react",
    "WAWebAddToFavoritesAction",
    "WAWebBizLabelUtils",
    "WAWebChatCollection",
    "WAWebContactModel",
    "WAWebEditLabelAssociationBridge",
    "WAWebLabelModel",
    "WAWebLabelPillColors",
    "WAWebLeadListConstants",
    "WAWebListItemParentType",
    "WAWebListUtils",
    "WAWebListsGatingUtils",
    "WAWebNoop",
    "WAWebRemoveFromFavoritesAction",
    "WAWebSchemaLabel",
    "WAWebStaleBaseCollection",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWid",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m = ["id"],
      p,
      _,
      f = _ || (_ = o("react")),
      g = n("$InternalEnum").Mirrored(["CREATE", "EDIT", "DELETE"]),
      h = n("$InternalEnum").Mirrored(["IN_PROGRESS", "SUCCESS", "ERROR"]);
    function y(e, t, n) {
      if (n === g.CREATE)
        return e === h.IN_PROGRESS
          ? s._(/*BTDS*/ "")
          : e === h.SUCCESS
            ? s._(/*BTDS*/ "")
            : e === h.ERROR
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
      if (t)
        switch (e) {
          case h.IN_PROGRESS:
            return s._(/*BTDS*/ "");
          case h.SUCCESS:
            return s._(/*BTDS*/ "");
          case h.ERROR:
            return s._(/*BTDS*/ "");
        }
      else
        switch (e) {
          case h.IN_PROGRESS:
            return s._(/*BTDS*/ "");
          case h.SUCCESS:
            return s._(/*BTDS*/ "");
          case h.ERROR:
            return s._(/*BTDS*/ "");
        }
    }
    var C = (function (t) {
      function a() {
        var e;
        return (
          (e = t.call(this) || this),
          (e.$LabelCollectionImpl$p_1 = new Map()),
          (e.$LabelCollectionImpl$p_2 = new Set()),
          (e.$LabelCollectionImpl$p_3 = new Set()),
          e.listenTo(e, "remove", b),
          e
        );
      }
      babelHelpers.inheritsLoose(a, t);
      var i = a.prototype;
      return (
        (i.initializeFromCache = function (t) {
          var e = this,
            n = t.filter(function (t) {
              var n = t.type === o("WAWebSchemaLabel").ListType.SERVER_ASSIGNED;
              return (
                n && e.addToServerAssignedLabelIdMap(t.id, t.predefinedId),
                !n &&
                (o("WAWebListUtils").skipsListOfUnknownType(t.type) ||
                  (o("WAWebListUtils").isDeviceLocalList(t) &&
                    !o("WAWebListUtils").isMetaAiListEnabled()))
                  ? (e.$LabelCollectionImpl$p_3.add(t.id), !1)
                  : !n && !e.hideIfLegacyLeadList(t)
              );
            }),
            r = n.map(function (e) {
              var t = e.id,
                n = babelHelpers.objectWithoutPropertiesLoose(e, m);
              return babelHelpers.extends({ id: t }, n);
            });
          this.add(r);
        }),
        (i.initializeAssociationsFromCache = function (t) {
          t.forEach(function (e) {
            var t = e.associationId,
              n = e.labelId;
            o("WAWebBizLabelUtils").addToLabelCollection(
              t,
              [n],
              o("WAWebListItemParentType").LabelItemParentType.Chat,
            );
          });
        }),
        (i.removeAllLabelsMD = function (t) {
          return this.addOrRemoveLabelsMD(
            (t.labels || []).map(function (e) {
              return { type: "remove", id: e };
            }),
            [t],
          );
        }),
        (i.addOrRemoveLabelsMD = function (t, n) {
          t.forEach(function (e) {
            var t = e.id,
              a = e.listType,
              i = e.type;
            n.forEach(function (e) {
              var n = o("WAWebBizLabelUtils").getParentTypeFromModel(e),
                l = e.id.toString();
              a === o("WAWebSchemaLabel").ListType.FAVORITES
                ? e.id instanceof r("WAWebWid") &&
                  (i === "add"
                    ? o("WAWebAddToFavoritesAction")
                        .addToFavoritesAction([e.id], { suppressToast: !0 })
                        .catch(r("WAWebNoop"))
                    : o("WAWebRemoveFromFavoritesAction")
                        .removeFromFavoritesAction(e.id, { suppressToast: !0 })
                        .catch(r("WAWebNoop")))
                : i === "add"
                  ? o("WAWebBizLabelUtils").addToLabelCollection(l, [t], n)
                  : o("WAWebBizLabelUtils").removeLabelFromCollection(l, t, n);
            });
          });
        }),
        (i.addOrRemoveLabels = function (t, n, r) {
          this.addOrRemoveLabelsWithResult(t, n, r);
        }),
        (i.addOrRemoveLabelsWithResult = function (a, i, l) {
          var t = this;
          if (a.length === 0 || i.length === 0)
            return (p || (p = n("Promise"))).resolve([]);
          var s = a.map(function (e) {
              var t = e.id,
                n = e.listType,
                r = e.type;
              return {
                id: t,
                type: r,
                writtenCount:
                  r === "add" || n === o("WAWebSchemaLabel").ListType.FAVORITES
                    ? i.length
                    : i.filter(function (e) {
                        var n;
                        return ((n = e.labels) != null ? n : []).includes(t);
                      }).length,
              };
            }),
            d = l == null ? void 0 : l.listUpdateMode,
            m = (l == null ? void 0 : l.suppressSuccessToast) === !0,
            _ = a.every(function (e) {
              return e.type === "add";
            }),
            g = i.some(function (e) {
              return e instanceof r("WAWebContactModel");
            });
          g &&
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "contact model is invalid for editLabelAssociation",
                  ])),
              )
              .sendLogs("contact model is invalid for editLabelAssociation");
          var C = y(h.ERROR, _, d),
            b = o("WAWebEditLabelAssociationBridge")
              .editLabelAssociation(this.$LabelCollectionImpl$p_4(a), i)
              .then(function () {
                t.addOrRemoveLabelsMD(a, i);
              }),
            v = b.then(
              function () {
                return s;
              },
              function () {
                return null;
              },
            );
          if (m)
            return (
              b.catch(function (e) {
                (o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "addingNewLabel dropped",
                    ])),
                ),
                  o("WAWebToastManager").ToastManager.open(
                    f.jsx(o("WAWebToast.react").Toast, { msg: C }),
                  ));
              }),
              v
            );
          var S = o("WAWebActionToast.react").genId(),
            R = new (o("WAWebActionToast.react").ActionType)(
              y(h.IN_PROGRESS, _, d),
            ),
            L = b
              .then(function () {
                return new (o("WAWebActionToast.react").ActionType)(
                  y(h.SUCCESS, _, d),
                );
              })
              .catch(function (e) {
                return (
                  o("WALogger").WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "addingNewLabel dropped",
                      ])),
                  ),
                  new (o("WAWebActionToast.react").ActionType)(C)
                );
              });
          return (
            o("WAWebToastManager").ToastManager.open(
              f.jsx(o("WAWebActionToast.react").ActionToast, {
                id: S,
                initialAction: R,
                pendingAction: L,
              }),
            ),
            v
          );
        }),
        (i.$LabelCollectionImpl$p_4 = function (t) {
          return t
            .map(function (e) {
              if (e.type === "remove") {
                var t = o(
                  "WAWebBizLabelUtils",
                ).mapManualLabelIdToDetectedOutcomeLabelId(e.id);
                if (t != null)
                  return [
                    babelHelpers.extends({}, e, {
                      listType: o("WAWebSchemaLabel").ListType.SERVER_ASSIGNED,
                      id: t,
                    }),
                    e,
                  ];
              }
              return e;
            })
            .flat(1);
        }),
        (i.getLabelsForModel = function (t, n) {
          return this.filter(function (e) {
            return e.labelItemCollection.get(
              o("WAWebBizLabelUtils").createLabelItemId(t, e.id, n),
            );
          }).map(function (e) {
            return e.id;
          });
        }),
        (i.getNextAvailableColor = function () {
          if (o("WAWebListsGatingUtils").isListsChatListRowPillEnabled()) {
            var e = new Set();
            this.forEach(function (t) {
              t.colorIndex != null && e.add(t.colorIndex);
            });
            var t = o("WAWebLabelPillColors").getCustomLabelColorIndices(),
              n = t.find(function (t) {
                return !e.has(t);
              });
            return n != null
              ? n
              : t[Math.floor(r("InsecureRandom").random() * t.length)];
          }
          var a = o("WAWebListUtils").getAllLabelColors(),
            i = new Set();
          this.forEach(function (e) {
            e.colorIndex != null && i.add(e.colorIndex);
          });
          var l = Array.from(i).sort(function (e, t) {
            return Number(e) - Number(t);
          });
          if (l.length === 0) return 0;
          var s = l.findIndex(function (e, t) {
            return e !== t;
          });
          return s >= 0
            ? s
            : l.length < a.length
              ? l.length
              : Math.floor(r("InsecureRandom").random() * a.length);
        }),
        (i.getChatLabelsWithUnarchivedAssociations = function () {
          return this.filter(function (e) {
            return e.count === 0
              ? !1
              : e.labelItemCollection.some(function (e) {
                  switch (e.parentType) {
                    case o("WAWebListItemParentType").LabelItemParentType.Chat:
                      var t = o("WAWebChatCollection").ChatCollection.get(
                        e.parentId,
                      );
                      return !(
                        t == null ||
                        t.archive === !0 ||
                        t.isLocked === !0
                      );
                    case o("WAWebListItemParentType").LabelItemParentType
                      .Contact:
                      return !1;
                  }
                });
          });
        }),
        (i.getActiveLists = function () {
          return this.filter(function (e) {
            return e.isActive !== !1;
          });
        }),
        (i.getNextOrderIndex = function () {
          var e = 0;
          return (
            this.forEach(function (t) {
              t.orderIndex > e && (e = t.orderIndex);
            }),
            e + 1
          );
        }),
        (i.getInactivePresetLists = function () {
          return this.filter(function (e) {
            return (
              e.isActive === !1 &&
              (o("WAWebListUtils").isBuiltInList(e.type) ||
                o("WAWebListUtils").isAiList(e.type) ||
                e.type === o("WAWebSchemaLabel").ListType.META_AI_THREAD)
            );
          });
        }),
        (i.getChatLists = function () {
          return this.filter(function (e) {
            return e.labelItemCollection.length === 0
              ? !0
              : e.labelItemCollection.some(function (e) {
                  switch (e.parentType) {
                    case o("WAWebListItemParentType").LabelItemParentType
                      .Chat: {
                      var t = o("WAWebChatCollection").ChatCollection.get(
                        e.parentId,
                      );
                      return !(t == null || t.isLocked === !0);
                    }
                    case o("WAWebListItemParentType").LabelItemParentType
                      .Contact:
                      return !1;
                  }
                });
          });
        }),
        (i.getCustomLists = function () {
          return this.filter(function (e) {
            return e.type === o("WAWebSchemaLabel").ListType.CUSTOM;
          });
        }),
        (i.hideIfLegacyLeadList = function (t) {
          return t.predefinedId !==
            o("WAWebLeadListConstants").LEGACY_LEAD_LIST_PREDEFINED_ID
            ? !1
            : (this.$LabelCollectionImpl$p_2.add(t.id), this.remove(t.id), !0);
        }),
        (i.isLegacyLeadListId = function (t) {
          return this.$LabelCollectionImpl$p_2.has(t);
        }),
        (i.isUnknownTypeListId = function (t) {
          return this.$LabelCollectionImpl$p_3.has(t);
        }),
        (i.getServerAssignedLabelIdMap = function () {
          return this.$LabelCollectionImpl$p_1;
        }),
        (i.addToServerAssignedLabelIdMap = function (t, n) {
          n != null && !this.$LabelCollectionImpl$p_1.has(t)
            ? this.$LabelCollectionImpl$p_1.set(t, n)
            : n == null &&
              o("WALogger").WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "label sync: malformed mutation, unexpected null predefinedId",
                  ])),
              );
        }),
        a
      );
    })(o("WAWebStaleBaseCollection").StaleBaseCollection);
    C.model = o("WAWebLabelModel").Label;
    function b(e) {
      var t = e.labelItemCollection;
      t.toArray().forEach(function (e) {
        var t = e.labelId,
          n = e.parentId,
          r = e.parentType,
          a = o("WAWebBizLabelUtils").getParentCollection(r).get(n);
        if (a) {
          var i;
          a.labels = ((i = a.labels) != null ? i : []).filter(function (e) {
            return e !== t;
          });
        }
      });
    }
    var v = new C();
    ((l.ListUpdateMode = g), (l.LabelCollection = v));
  },
  226,
);
