function readMark(subject) {
    return parseInt(prompt(`Enter mark of ${subject}`))
}

function calculateTotal() {
    let eng_mark = readMark("english")
    let mal_mark = readMark("malayalam")
    let science_mark = readMark("science")
    let maths_mark = readMark("mathematics")
    let social_mark = readMark("social science")

    let total = eng_mark + mal_mark + science_mark + maths_mark + social_mark
    return total
}

/* using loop and array */
const n = 5
function calculateTotalUsingArray() {
    const subjects = ["english", "malayalam","science","mathematics","social science"]
    let total = 0
    for (let i = 0; i < subjects.length; i++) {
        let mark = readMark(subjects[i])
        total = total + mark
        // marks.push(mark)
    }
    return total
}

function calculateGrade() {
    let total = calculateTotal()
    //let total = calculateTotalUsingArray()   
    let average = Math.round((total) / n)
    let grade = '';
    if (average >= 90) {
        grade = 'A+'
    }
    else if (average >= 80 && average < 90) {
        grade = 'A'
    }
    else if (average >= 70 && average < 80) {
        grade = 'B'
    }
    else if (average >= 60 && average < 70) {
        grade = 'C'
    }
    else if (average >= 50 && average < 60) {
        grade = 'D'
    }
    else if (average < 50) {
        grade = 'F'
    }
    else {
        console.log("Invalid")
    }
    alert(`Total Marks = ${total}\nAverage Marks = ${average}\nGrade = ${grade}`)
}
calculateGrade()