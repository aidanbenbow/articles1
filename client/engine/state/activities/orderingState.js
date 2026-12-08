import { SCORING_CONFIG } from '../../layout/config/scoringConfig.js'
import { ActivityState } from './activityState.js'

// filepath: d:\articles1\client\engine\state\activities\orderingState.js

export class OrderingState extends ActivityState {
    constructor(section) {
        super(section)
        this.items = [...(section.items || [])]
        this.shuffleItems()
        this.checked = false
        this.correct = false
        this.correctCount = 0
         this.correctFeedback =
            section.feedback ||
            "Great job! You've reconstructed the process."

        this.feedback = ''
    }

    moveItem(itemIndex, direction) {
        if (this.checked) return false
        const targetIndex = direction === 'up' ? itemIndex - 1 : itemIndex + 1

        if (targetIndex < 0 || targetIndex >= this.items.length) {
            return false
        }

        ;[this.items[itemIndex], this.items[targetIndex]] = [
            this.items[targetIndex],
            this.items[itemIndex]
        ]

        // this.checked = false
        // this.correct = false
        // this.feedback = ''

        return true
    }

    checkAnswer(correctItems) {
        // Prevent another attempt.
    if (this.checked) return this.correct;
    this.correctCount = this.items.filter(
        (item, index) => item === correctItems[index]
    ).length

    this.correct =
        this.items.length === correctItems.length &&
        this.correctCount === correctItems.length

    this.checked = true

    this.feedback = this.correct
        ? this.correctFeedback
        : 'Not quite. Try rearranging the steps.'

    return this.correct
}
getScore() {
    if (!this.checked) return 0

    return this.correctCount *
        SCORING_CONFIG.activities.ordering.pointsPerUnit
}
    shuffleItems() {
        for (let i = this.items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            ;[this.items[i], this.items[j]] = [this.items[j], this.items[i]]
        }
    }

    getItems() {
        return this.items
    }
    getChecked() {
    return this.checked
}

getFeedback() {
    return this.feedback
}

    isCorrect() {
        return this.correct
    }

    isComplete() {
        return this.checked
    }

    reset() {
        this.items = [...this.section.items]
        this.checked = false
        this.correct = false
        this.feedback = ''
        this.correctCount = 0
        this.shuffleItems()
    }
    restoreState(saved = {}) {
    if (Array.isArray(saved.items)) {
        this.items = [...saved.items]
    }

    this.checked = saved.checked ?? false
    this.correct = saved.correct ?? false
    this.correctCount = saved.correctCount ?? 0
    this.feedback = saved.feedback ?? ''
}
reorderItem(sourceIndex, targetIndex) {
    if (this.checked) return false
    if (
        sourceIndex < 0 ||
        sourceIndex >= this.items.length ||
        targetIndex < 0 ||
        targetIndex >= this.items.length ||
        sourceIndex === targetIndex
    ) {
        return false
    }

    const [item] = this.items.splice(sourceIndex, 1)
    this.items.splice(targetIndex, 0, item)

    // this.checked = false
    // this.correct = false
    // this.correctCount = 0
    // this.feedback = ''

    return true
}
}