export function resolveValue(value, context) {
    if (typeof value === 'function') {
        const result = value(context);
        console.log('Resolved function value:', result);
        console.log('Context player stats:', context.playerStats);
        return result
    }

    if(typeof value === 'string' && value in context) {
        return context[value]
    }

    return value
}