// Order two letters alphabetically if their frequencies are equal
const OrderByAscending = (a, b) => {
    return a.localeCompare(b)
}

const OrderByFrequencyThenAlphabetically = (letters) => {
    return Object.entries(letters).sort((a, b) => b[1] - a[1] || OrderByAscending(a[0], b[0]))
}
export default OrderByFrequencyThenAlphabetically