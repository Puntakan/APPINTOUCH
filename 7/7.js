function Calculate(x) {
    let water = 5832;
    for (let i = 0; i < x; i++) {
        water -= water / 3;
    }
    return water;
}

console.log(Calculate(7));