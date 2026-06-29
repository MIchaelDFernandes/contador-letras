const OrderAlphabetically = (letters) => {
    return Object.entries(letters).sort((a, b) => a[0].localeCompare(b[0]))
}
export default OrderAlphabetically
