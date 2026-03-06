
const output_1 = add_two_number(10, 20)
function add_two_number(num_1, num_2) {
    let add = num_1 + num_2
    return add
}

// const output = add_two_number(10, 20)

console.log("Output 1 : ", output_1)

const add_two_number_1 = function (num_1, num_2) {
    return num_1 + num_2
}

console.log("Output 2 : ", add_two_number_1(50, 50))

const sum_two_number_2 = (a, b) => a + b

console.log(sum_two_number_2("Output_3 : ", sum_two_number_2(10, 10)))

const sum_two_number_3 = (a, b) => {
    return a + b
}

console.log(sum_two_number_2("Output_4 : ", sum_two_number_3(20, 30)))