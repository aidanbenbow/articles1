export function resolveValue(value, context) {
    if (typeof value === 'function') {
        const result = value(context);
        
        return result
    }

    if(typeof value === 'string' && value in context) {
        return context[value]
    }

    return value
}