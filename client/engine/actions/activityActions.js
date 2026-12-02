
export class ActivityActions {
    constructor(engine) {
        this.engine = engine

        this.handlers = {
            moveOrderingItem: node => this.moveOrderingItem(node),
            checkOrdering: node => this.checkOrdering(node),
            checkDragDrop: node => this.checkDragDrop(node),
            dropDragDropWord: node => this.dropDragDropWord(node),
            reorderOrderingItem: node => this.reorderOrderingItem(node),
        }
    }
dropDragDropWord(node) {
    const { drag, target } = node

    this.engine.context.placeDragDropWord(
        target.sectionId,
        target.gapIndex,
        drag.word
    )

    this.emitLayoutChanged()
}
    moveOrderingItem(node) {
        this.engine.context.moveOrderingItem(
            node.sectionId,
            node.itemIndex,
            node.direction
        )

        this.emitLayoutChanged()
    }

    checkOrdering(node) {
         const result = this.engine.context.checkOrdering(node.sectionId)

        this.emitLayoutChanged()
    }

    checkDragDrop(node) {
        
        const sectionId = node.dragDropId || node.sectionId
        const result = this.engine.context.checkDragDrop(sectionId)

        if (!result) return

        if (result.scoreAwarded) {
            this.engine.context
                .getAnimationManager()
                .play('dragDropComplete', 'lesson-score', {
                    from: result.totalScore - result.score,
                    to: result.totalScore
                })
        }

        this.emitLayoutChanged()
    }
reorderOrderingItem(node) {
    const { drag, target } = node

    this.engine.context.reorderOrderingItem(
        target.sectionId,
        drag.itemIndex,
        target.itemIndex
    )

    this.emitLayoutChanged()
}
    emitLayoutChanged() {
        this.engine.emit('layoutChanged', {
            layout: this.engine.context.getLayout().layoutNodes
        })
    }
}
