const student = {
    Name: "Mohammod Rahim",
    roll: 20,
    math_number: 85,
    address: "address_1"
}


for (const key in student) {

    const value = student[key]
    console.log(key, " = ", value)
}