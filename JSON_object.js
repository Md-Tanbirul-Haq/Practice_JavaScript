// const student = {
//     Name: "Mohammod Rahim",
//     roll: 20,
//     math_number: 85,
//     address: "address_1",
//     subject: ["Bangla", "English", "Math"]
// }

// console.log(student)
// console.log(typeof (student))

// const json_student = JSON.stringify(student)

// console.log(json_student)
// console.log(typeof (json_student))

// const student_object = JSON.parse(json_student)


// console.log(student_object)
// console.log(typeof (student_object))


const data = () => {
    fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(response => response.json())
        .then(json => console.log(json))
}
