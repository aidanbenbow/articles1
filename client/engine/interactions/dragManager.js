
export class DragManager {
    constructor(engine) {
        this.engine = engine
        this.dragState = null
    }

    getDragState() {
        return this.dragState
    }

    startDrag(node, pointer) {
        if (!node || !pointer) return

        this.dragState = {
            type: node.type,
            node,
            word: node.text,
            wordIndex: node.wordIndex,
            itemIndex: node.itemIndex,
            sectionId: node.sectionId,
            dragDropId: node.dragDropId,
            orderingId: node.orderingId,
            startX: pointer.x,
            startY: pointer.y,
            x: pointer.x,
            y: pointer.y,
        }

        this.engine.emit('dragChanged', this.dragState)
    }

    updateDrag(pointer) {
        if (!this.dragState || !pointer) return

        this.dragState = {
            ...this.dragState,
            x: pointer.x,
            y: pointer.y,
        }

        this.engine.emit('dragChanged', this.dragState)
    }

    completeDrop(target) {
        if (!this.dragState || !target) {
            this.cancelDrag()
            return
        }

        const drag = this.dragState

        this.dragState = null
        this.engine.emit('dragChanged', null)

        this.engine.context
            .getInteractionManager()
            .handleDrop(drag, target)
    }

    endDrag() {
        const drag = this.dragState
        this.dragState = null
        this.engine.emit('dragChanged', null)
        return drag
    }

    cancelDrag() {
        if (!this.dragState) return

        this.dragState = null
        this.engine.emit('dragChanged', null)
    }
    rectsOverlap(rect1, rect2) {
    return !(
        rect1.x + rect1.width < rect2.x ||
        rect1.x > rect2.x + rect2.width ||
        rect1.y + rect1.height < rect2.y ||
        rect1.y > rect2.y + rect2.height
    )
}
findDropTarget(
        dragState,
        pointerX = dragState.x,
        pointerY = dragState.y
    ) {
        const layout =
            this.engine.context.getLayout()

        const viewport =
            this.engine.context.getViewport()

        const dragNode =
            dragState.node

        if (!dragNode) {
            return null
        }

        /*
         * The dragged word follows the pointer by its
         * centre, so create the screen-space rectangle.
         */
        const dragRect = {
            x:
                pointerX -
                dragNode.width / 2,

            y:
                pointerY -
                dragNode.height / 2,

            width: dragNode.width,
            height: dragNode.height
        }

        let dropTarget = null

        const visit = (node) => {
            if (!node || dropTarget) {
                return
            }

            /*
             * Check this node.
             */
            if (
                node.type === 'dragDropGap' &&
                node.interactive === true
            ) {
                const gapRect = {
                    x: node.x,

                    y:
                        (node.worldY ?? node.y ?? 0) -
                        viewport.y,

                    width: node.width,
                    height: node.height
                }

                if (
                    this.rectsOverlap(
                        dragRect,
                        gapRect
                    )
                ) {
                    dropTarget = node
                    return
                }
            }

            /*
             * Then recursively inspect children.
             */
            if (!node.children) {
                return
            }

            const children =
                Array.isArray(node.children)
                    ? node.children
                    : Object.values(node.children)
                        .flat()
                        .filter(Boolean)

            for (const child of children) {
                visit(child)

                if (dropTarget) {
                    return
                }
            }
        }

        let rootNodes

        if (Array.isArray(layout)) {
            rootNodes = layout
        } else if (layout instanceof Map) {
            rootNodes = [...layout.values()]
        } else if (layout?.layoutNodes) {
            rootNodes =
                layout.layoutNodes instanceof Map
                    ? [...layout.layoutNodes.values()]
                    : Object.values(layout.layoutNodes)
        } else {
            rootNodes = []
        }

        /*
         * Search from the visually topmost root.
         */
        for (
            let i = rootNodes.length - 1;
            i >= 0;
            i--
        ) {
            visit(rootNodes[i])

            if (dropTarget) {
                break
            }
        }

        return dropTarget
    }
}
